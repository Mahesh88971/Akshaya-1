import { useEffect, useRef, useState } from "react";

import type { Service } from "./content";
import { Loop } from "./Loop";
import { Button } from "./parts";

interface Props {
  service: Service | null;
  onClose: () => void;
  onStart: (service: Service) => void;
}

/** Service details: a centred panel on wide screens, a bottom sheet on phones. */
export function ServiceDialog({ service, onClose, onStart }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (service) dialog.current?.showModal();
  }, [service]);

  if (!service) return null;

  const leave = (after?: () => void) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      dialog.current?.close();
      setLeaving(false);
      onClose();
      after?.();
    }, 320);
  };

  return (
    <dialog
      ref={dialog}
      className={leaving ? "sheet is-leaving" : "sheet"}
      aria-labelledby="sheet-title"
      onCancel={(event) => {
        event.preventDefault();
        leave();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) leave();
      }}
    >
      <div className="sheet-body">
        <div className="sheet-art">
          <Loop name={service.film} />
        </div>
        <div className="sheet-copy">
          <h2 id="sheet-title">{service.title}</h2>
          <p>{service.detail}</p>
          <h3>This can include</h3>
          <ul>
            {service.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <Button onClick={() => leave(() => onStart(service))}>Start a Project</Button>
        </div>
        <button type="button" className="sheet-close" onClick={() => leave()} aria-label="Close">
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M3 3L17 17M17 3L3 17" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </button>
      </div>
    </dialog>
  );
}
