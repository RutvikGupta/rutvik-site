"use client";

import { ReactNode, useId, useState } from "react";

/** Inline "read more" toggle; height animates via `.expand` in globals.css. */
export function Disclosure({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="mt-5">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group inline-flex items-center gap-2 text-[14px] text-white/55 transition-colors hover:text-white"
      >
        <span className="plus inline-block text-[16px] leading-none">+</span>
        <span className="inline-block first-letter:uppercase">{label}</span>
      </button>
      <div id={id} className="expand" data-open={open}>
        <div>
          <p className="pt-3 text-[14px] leading-[1.7] text-white/50">
            {children}
          </p>
        </div>
      </div>
    </div>
  );
}
