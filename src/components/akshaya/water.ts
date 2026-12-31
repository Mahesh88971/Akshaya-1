/**
 * AKSHAYA water engine.
 *
 * One WebGL2 fragment shader draws everything that reads as "water" on the site:
 * translucent sheets of colour folding over one another, four fine strands in
 * the accent colours, and ring ripples that refract both. The opening sequence and
 * the hero share a single instance, so one flows into the other without a cut.
 */

export interface WaterParams {
  /** Origin of the ribbon, in units of canvas height from the centre (y is up). */
  ox: number;
  oy: number;
  /** Direction of flow in radians. */
  angle: number;
  scale: number;
  /** How far along its length the ribbon has been revealed. */
  flow: number;
  /** Radius of still, clear water held open at the centre. */
  pool: number;
  /** Presence of the coloured strands, 0 to 1. */
  strands: number;
}

export interface Water {
  params: WaterParams;
  /** Drop a ripple at client coordinates. */
  ripple: (clientX: number, clientY: number, strength?: number) => void;
  aspect: () => number;
  destroy: () => void;
}

const MAX_RIPPLES = 8;

const VERTEX = `#version 300 es
in vec2 a;
void main(){ gl_Position = vec4(a, 0., 1.); }`;

const FRAGMENT = `#version 300 es
precision highp float;
out vec4 frag;
uniform vec2 uRes;
uniform float uT;
uniform vec4 uRip[${MAX_RIPPLES}];
uniform vec4 uPose;   // ox, oy, angle, scale
uniform vec3 uState;  // flow, pool, strands
uniform vec3 uGround;
uniform vec3 uShade;
uniform vec3 uGlint;
uniform vec3 uSheets[5];
uniform vec3 uStrands[4];
uniform float uVeil;  // opacity of the sheets

float spine(float u){
  return .15 * sin(u * 4.3 + .5 + .35 * sin(uT * .17)) + .035 * sin(u * 7.1 - uT * .26 + 1.2);
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;

  // Ripples: decaying ring waves, summed as a surface gradient.
  vec2 g = vec2(0.);
  for (int i = 0; i < ${MAX_RIPPLES}; i++) {
    vec4 r = uRip[i];
    if (r.w <= 0.) continue;
    vec2 d = p - r.xy;
    float l = length(d) + 1e-4;
    float w = l - r.z * .3;
    float env = exp(-w * w * 110.) * exp(-r.z * 1.15) * r.w;
    g += d / l * cos(w * 62.) * env;
  }
  // Slow swell, so still water is never quite still.
  g += .05 * vec2(sin(p.y * 7. + p.x * 3. + uT * .5), cos(p.x * 6. - p.y * 4. + uT * .42));

  vec2 q = p + g * .02;
  float light = dot(g, vec2(-.55, .83));

  float swell = .5 + .5 * sin(q.x * 3.1 + sin(q.y * 4.2 + uT * .13) * 1.4 - uT * .1);
  vec3 col = mix(uGround, uShade, swell * .45);
  col = mix(col, uShade, clamp(-light, 0., 1.) * .7);
  col = mix(col, uGlint, clamp(light, 0., 1.) * .65);

  // Ribbon space: u runs with the flow, v across it.
  vec2 d = (q - uPose.xy) / uPose.w;
  float ca = cos(uPose.z), sa = sin(uPose.z);
  float u = dot(d, vec2(ca, sa));
  float v = dot(d, vec2(-sa, ca));

  float shown = smoothstep(0., .35, uState.x - u + .09 * sin(v * 11. + uT * .9) + .04 * sin(v * 27. - uT));
  float still = length(p) + .018 * sin(atan(p.y, p.x) * 5. + uT * .9) + .01 * sin(atan(p.y, p.x) * 9. - uT * .7);
  shown *= mix(1., smoothstep(uState.y, uState.y + .07, still), step(0., uState.y));

  float px = fwidth(v) + 1e-5;
  float c0 = spine(u);

  // Sheets, back to front.
  for (int i = 0; i < 5; i++) {
    float f = float(i);
    float c = c0 + (f - 2.) * .05 * sin(u * 2.9 + uT * .13 + f * .5)
            + .032 * sin(u * 5.2 - uT * .21 + f * 1.9);
    float w = .012 + .115 * pow(.5 + .5 * sin(u * 4.1 + f * 1.25 - uT * .15), 1.4);
    float s = (v - c) / w;
    float e = 1. - smoothstep(1. - 1.5 * px / w, 1. + 1.5 * px / w, abs(s));
    if (e <= 0.) continue;
    float k = .5 + .5 * s;
    vec3 hue = uSheets[i];
    vec3 bright = mix(hue, vec3(1., .9, .7), .24);
    vec3 sheet = mix(mix(bright, hue, smoothstep(0., .6, k)), hue * .62, smoothstep(.72, 1., k) * .6);
    sheet = mix(sheet, vec3(1., .97, .9), .26 * exp(-pow((k - .16) * 9., 2.)));
    float fine = abs(fract(k * 13. + f * .3) - .5);
    float fw = 13. * px / w * .5;
    sheet = mix(sheet, bright, (1. - smoothstep(.035, .035 + fw + .02, fine)) * .5 * smoothstep(.5, .1, fw));
    float o = (.84 + .03 * f) * mix(.78, 1., smoothstep(0., .55, k));
    col = mix(col, sheet, e * o * uVeil * shown);
  }

  // Four strands, after the peacock's tail.
  for (int i = 0; i < 4; i++) {
    float f = float(i);
    // Each strand parts from the ribbon, sways, and tapers to a point of its own.
    float along = clamp((u + .85) / (1.22 + .05 * sin(f * 2.4)), 0., 1.);
    float open = smoothstep(.3, 1., along);
    float c = c0 - .035 - open * (.045 + .085 * f)
            - open * .045 * sin(u * 7.5 + f * .55 + uT * .24)
            + .014 * sin(u * 5. + f * 1.7 - uT * .3);
    float w = .0088 * pow(max(sin(along * 3.1416), 0.), .8);
    float e = (1. - smoothstep(w - px, w + px, abs(v - c))) * smoothstep(0., .0012, w);
    col = mix(col, uStrands[i], e * shown * uState.z);
  }

  col += clamp(light, 0., 1.) * .06;
  frag = vec4(min(col, vec3(1.)), 1.);
}`;

/** Colours of one body of water, as hex values. */
interface WaterColours {
  ground: string;
  shade: string;
  glint: string;
  /** Back to front. */
  sheets: [string, string, string, string, string];
  strands: [string, string, string, string];
  veil: number;
}

/** `ground` matches --ground in akshaya.css. */
const palettes = {
  mist: {
    ground: "#e9e8f8",
    shade: "#c6cbee",
    glint: "#ffffff",
    sheets: ["#075a9b", "#8db9f0", "#f5b69e", "#8db9f0", "#075a9b"],
    strands: ["#f5b69e", "#8db9f0", "#f5b69e", "#8db9f0"],
    veil: 1,
  },
} satisfies Record<string, WaterColours>;

const toRgb = (hex: string) =>
  [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16) / 255);

export function heroPose(aspect: number): Pick<WaterParams, "ox" | "oy" | "angle" | "scale"> {
  if (aspect < 0.85) return { ox: 0.02, oy: -0.24, angle: -0.42, scale: 0.52 };
  return { ox: -0.3, oy: -0.37, angle: -0.06, scale: 0.86 };
}

export function createWater(
  canvas: HTMLCanvasElement,
  initial: WaterParams,
  { still = false, on = "mist" }: { still?: boolean; on?: keyof typeof palettes } = {},
): Water | null {
  const colours = palettes[on];
  const gl = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Water shader failed to link", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const slot = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(slot);
  gl.vertexAttribPointer(slot, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const uRes = at("uRes");
  const uT = at("uT");
  const uRip = at("uRip");
  const uPose = at("uPose");
  const uState = at("uState");
  gl.uniform3fv(at("uGround"), toRgb(colours.ground));
  gl.uniform3fv(at("uShade"), toRgb(colours.shade));
  gl.uniform3fv(at("uGlint"), toRgb(colours.glint));
  gl.uniform3fv(at("uSheets"), colours.sheets.flatMap(toRgb));
  gl.uniform3fv(at("uStrands"), colours.strands.flatMap(toRgb));
  gl.uniform1f(at("uVeil"), colours.veil);

  const params = { ...initial };
  const ripples = new Float32Array(MAX_RIPPLES * 4);
  let nextRipple = 0;
  let quality = Math.min(window.devicePixelRatio || 1, 1.5);
  let time = 14;
  let last = 0;
  let frame = 0;
  let visible = true;
  let slowFrames = 0;

  const resize = () => {
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * quality));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * quality));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const draw = () => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uT, time);
    gl.uniform4fv(uRip, ripples);
    gl.uniform4f(uPose, params.ox, params.oy, params.angle, params.scale);
    gl.uniform3f(uState, params.flow, params.pool, params.strands);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const elapsed = last ? (now - last) / 1000 : 0.016;
    last = now;
    const dt = Math.min(elapsed, 0.06);
    time += dt;
    for (let i = 0; i < MAX_RIPPLES; i++) {
      const age = (ripples[i * 4 + 2] ?? 0) + dt;
      ripples[i * 4 + 2] = age;
      if (age > 5) ripples[i * 4 + 3] = 0;
    }
    // Trade resolution for smoothness on slower graphics hardware.
    slowFrames = elapsed > 0.03 && elapsed < 0.4 ? slowFrames + 1 : Math.max(0, slowFrames - 1);
    if (slowFrames > 24 && quality > 0.6) {
      quality *= 0.75;
      slowFrames = 0;
      resize();
    }
    draw();
  };

  const play = () => {
    if (still || frame || !visible) return;
    last = 0;
    frame = requestAnimationFrame(tick);
  };
  const pause = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };

  const sizes = new ResizeObserver(() => {
    resize();
    draw();
  });
  sizes.observe(canvas);
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) play();
    else pause();
  });
  sight.observe(canvas);
  resize();
  draw();
  play();

  return {
    params,
    aspect: () => canvas.clientWidth / Math.max(1, canvas.clientHeight),
    ripple(clientX, clientY, strength = 1) {
      const box = canvas.getBoundingClientRect();
      ripples.set(
        [
          (clientX - box.left - box.width / 2) / box.height,
          -(clientY - box.top - box.height / 2) / box.height,
          0,
          strength,
        ],
        nextRipple * 4,
      );
      nextRipple = (nextRipple + 1) % MAX_RIPPLES;
    },
    destroy() {
      pause();
      sizes.disconnect();
      sight.disconnect();
      gl.deleteProgram(program);
    },
  };
}

/**
 * Lets a mouse or a finger disturb a water canvas as it passes over `area`.
 *
 * Fingers are followed with touch events, because pointer events stop as soon as
 * the browser starts to scroll. The listeners are passive, so scrolling stays free.
 */
export function trailRipples(area: HTMLElement, water: Water) {
  let x = 0;
  let y = 0;
  const trail = (toX: number, toY: number, gap: number, strength: number) => {
    if (Math.hypot(toX - x, toY - y) < gap) return;
    x = toX;
    y = toY;
    water.ripple(x, y, strength);
  };
  const onMove = (event: PointerEvent) => {
    if (event.pointerType === "mouse") trail(event.clientX, event.clientY, 110, 0.4);
  };
  const onTouch = (event: TouchEvent) => {
    const finger = event.touches[0];
    if (finger) trail(finger.clientX, finger.clientY, 46, 0.6);
  };
  const onDown = (event: PointerEvent) => {
    x = event.clientX;
    y = event.clientY;
    water.ripple(x, y, 1.1);
  };
  area.addEventListener("pointermove", onMove);
  area.addEventListener("touchmove", onTouch, { passive: true });
  area.addEventListener("pointerdown", onDown);
  return () => {
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("touchmove", onTouch);
    area.removeEventListener("pointerdown", onDown);
  };
}
