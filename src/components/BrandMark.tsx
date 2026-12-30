import { useId } from "react";

type BrandMarkProps = {
  size?: number;
};

export function BrandMark({ size = 30 }: BrandMarkProps) {
  // Nav and footer both render the mark, so each gradient needs its own id.
  const gradientId = useId();

  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="8" fill={`url(#${gradientId})`} />
        <path d="M8 9h4.2l4 5-4 5H8l4-5-4-5z" fill="#1a130c" />
        <path d="M14 9h4.2l4 5-4 5H14l4-5-4-5z" fill="#1a130c" opacity="0.55" />
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="28" y2="28">
            <stop stopColor="#ffd75e" />
            <stop offset="1" stopColor="#ff6a35" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}
