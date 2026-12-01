import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

type CopyButtonProps = {
  value: string;
  label?: string;
  className?: string;
};

export function CopyButton({ value, label = "复制", className = "" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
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
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      if (timer.current) {
        window.clearTimeout(timer.current);
      }
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`copy-btn ${className}`}
        aria-label={copied ? "已复制" : "复制到剪贴板"}
      >
        {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
        <span>{copied ? "已复制" : label}</span>
      </button>
      {/* The visible label flips on the focused button, which screen readers do
          not reliably re-announce; a live region does. */}
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "已复制到剪贴板" : ""}
      </span>
    </>
  );
}
