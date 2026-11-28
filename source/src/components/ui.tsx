import { useEffect, useRef, useState, type ReactNode } from "react";
import { useApp } from "../lib/store";
import { openState } from "../lib/util";

/** Eight-point-star lattice, tinted with the current accent colour. */
export const Pattern = () => <div className="pat" aria-hidden="true" />;

export const DemoTag = ({ children }: { children: ReactNode }) => <span className="demo-tag">{children}</span>;

export function CopyButton({ text }: { text: string }) {
  const { t } = useApp();
  const [done, setDone] = useState(false);
  const ref = useRef<HTMLButtonElement>(null);
  const selectFallback = () => {
    const val = ref.current?.closest(".cbox")?.querySelector(".val");
    if (!val) return;
    const range = document.createRange();
    range.selectNodeContents(val);
    const sel = window.getSelection();
    sel?.removeAllRanges();
    sel?.addRange(range);
  };
  return (
    <button
      ref={ref}
      type="button"
      className="small-btn"
      onClick={() => {
        try {
          navigator.clipboard.writeText(text).then(
            () => {
              setDone(true);
              setTimeout(() => setDone(false), 1500);
            },
            selectFallback,
          );
        } catch {
          selectFallback();
        }
      }}
    >
      {done ? t.copied : t.copy}
    </button>
  );
}

/** Live open/closed badge, refreshed every minute, in the restaurant's time zone. */
export function OpenBadge() {
  const { t } = useApp();
  const [state, setState] = useState(openState);
  useEffect(() => {
    const id = setInterval(() => setState(openState()), 60_000);
    return () => clearInterval(id);
  }, []);
  const text = state.open
    ? t.openNow(state.until)
    : t.closedNow(state.from ? `${t.days[state.fromDay]} ${state.from}` : "");
  return (
    <span className={`open-badge ${state.open ? "is-open" : "is-closed"}`}>
      <span className="dot" aria-hidden="true" />
      {text}
    </span>
  );
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
  wide?: boolean;
}
export function Field({ id, label, error, children, wide }: FieldProps) {
  return (
    <div className={`field${error ? " bad" : ""}${wide ? " wide" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
      <span className="err" id={`${id}-err`} aria-live="polite">
        {error ?? ""}
      </span>
    </div>
  );
}

/** Native <dialog> wrapper: focus trap, Escape and backdrop click come for free. */
export function Sheet({
  open,
  onClose,
  labelledBy,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className={className}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
    >
      {open && children}
    </dialog>
  );
}
