import { useRef, type ReactNode } from "react";
import { useInView, useReducedMotion } from "../lib/hooks";

export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { rootMargin: "0px 0px -4% 0px", threshold: 0.04, once: true });

  return { ref, visible: reduced || inView };
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
