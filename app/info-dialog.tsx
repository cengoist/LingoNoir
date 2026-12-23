"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

export function InfoDialog({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    function sync() {
      if (location.hash === `#${id}`) dialog.showModal();
      else dialog.close();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [id]);

  return (
    <dialog ref={ref} id={id} aria-labelledby={`${id}-title`}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onClose={() => {
        if (location.hash === `#${id}`) history.replaceState(history.state, "", location.pathname + location.search);
      }}>
      <article>
        <button aria-label="Kapat" onClick={() => ref.current?.close()}><X size={22} /></button>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </article>
    </dialog>
  );
}
