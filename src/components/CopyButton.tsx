import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

type CopyState = "idle" | "copied" | "failed";

// The async Clipboard API needs a secure context. Fall back to a temporary
// textarea so the button still works on plain http and older browsers.
async function copyText(value: string): Promise<boolean> {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Permission denied or document not focused: try the legacy path.
    }
  }

  const area = document.createElement("textarea");
  area.value = value;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.top = "0";
  area.style.opacity = "0";
  area.style.pointerEvents = "none";
  document.body.appendChild(area);
  area.select();

  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  area.remove();
  return ok;
}

export function CopyButton({ value, label = "复制", className = "" }: CopyButtonProps) {
  const [state, setState] = useState<CopyState>("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      if (timer.current) {
        window.clearTimeout(timer.current);
      }
    },
    [],
  );

  const copy = async () => {
    const ok = await copyText(value);
    setState(ok ? "copied" : "failed");
    if (timer.current) {
      window.clearTimeout(timer.current);
    }
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };

  const text = state === "copied" ? "已复制" : state === "failed" ? "复制失败" : label;
  const status =
    state === "copied" ? "已复制到剪贴板" : state === "failed" ? "复制失败，请手动复制" : "";

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`copy-btn ${state === "copied" ? "is-copied" : ""} ${state === "failed" ? "is-failed" : ""} ${className}`}
        aria-label={
          state === "copied" ? "已复制" : state === "failed" ? "复制失败" : "复制到剪贴板"
        }
      >
        {state === "copied" ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
        <span>{text}</span>
      </button>
      {/* The visible label flips on the focused button, which screen readers do
          not reliably re-announce; a live region does. */}
      <span className="sr-only" role="status" aria-live="polite">
        {status}
      </span>
    </>
  );
}
