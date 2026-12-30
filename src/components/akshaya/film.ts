/**
 * Draws the logo film without its off-white background, so it can play over colour.
 *
 * Each pixel is split into "background" and "ink" so that ink over the original
 * background gives back exactly the original pixel. Saturated colours stay fully
 * opaque and therefore unchanged; only the paper and its soft shadows turn clear.
 */

const VERTEX = `
attribute vec2 a;
varying vec2 uv;
void main(){ uv = vec2(a.x * .5 + .5, .5 - a.y * .5); gl_Position = vec4(a, 0., 1.); }`;

const FRAGMENT = `
precision mediump float;
varying vec2 uv;
uniform sampler2D film;
const vec3 PAPER = vec3(.9765, .9765, .9686);
void main(){
  vec3 c = texture2D(film, uv).rgb;
  vec3 share = c / PAPER;
  float ink = 1. - min(min(share.r, share.g), share.b);
  float alpha = smoothstep(.035, .4, ink);
  gl_FragColor = vec4(clamp(c - (1. - alpha) * PAPER, 0., alpha), alpha);
}`;

/** Returns a function that paints the film's current frame, or null without WebGL. */
export function keyFilm(film: HTMLVideoElement, canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true });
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
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  return () => {
    if (film.readyState < 2) return;
    if (canvas.width !== film.videoWidth) {
      canvas.width = film.videoWidth;
      canvas.height = film.videoHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, film);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}
