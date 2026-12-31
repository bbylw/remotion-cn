// Frame-accurate motion primitives mirroring Remotion's spring() and interpolate().
// Every value is a pure function of `frame`, so scrubbing to any frame renders the exact state.

export type SpringConfig = {
  damping?: number;
  stiffness?: number;
  mass?: number;
  overshootClamping?: boolean;
};

export type SpringOptions = SpringConfig & {
  frame: number;
  fps?: number;
  from?: number;
  to?: number;
  delay?: number;
};

export function spring({
  frame,
  fps = 30,
  from = 0,
  to = 1,
  damping = 10,
  stiffness = 100,
  mass = 1,
  overshootClamping = false,
  delay = 0,
}: SpringOptions): number {
  const t = Math.max(0, (frame - delay) / fps);
  if (t <= 0) {
    return from;
  }

  const omega0 = Math.sqrt(stiffness / mass);
  const zeta = damping / (2 * Math.sqrt(stiffness * mass));
  let progress: number;

  if (zeta < 1) {
    const wd = omega0 * Math.sqrt(1 - zeta * zeta);
    const decay = Math.exp(-zeta * omega0 * t);
    progress = 1 - decay * (Math.cos(wd * t) + ((zeta * omega0) / wd) * Math.sin(wd * t));
  } else if (Math.abs(zeta - 1) < 1e-6) {
    progress = 1 - Math.exp(-omega0 * t) * (1 + omega0 * t);
  } else {
    const root = Math.sqrt(zeta * zeta - 1);
    const r1 = -omega0 * (zeta - root);
    const r2 = -omega0 * (zeta + root);
    const a = -r2 / (r1 - r2);
    const b = r1 / (r1 - r2);
    progress = 1 - (a * Math.exp(r1 * t) + b * Math.exp(r2 * t));
  }

  if (overshootClamping) {
    progress = Math.min(1, Math.max(0, progress));
  }
  return from + (to - from) * progress;
}

export type InterpolateOptions = {
  extrapolateLeft?: "clamp" | "extend";
  extrapolateRight?: "clamp" | "extend";
  easing?: (t: number) => number;
};

const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export const Easing = {
  linear: (t: number) => t,
  quad: (t: number) => t * t,
  cubic: (t: number) => t * t * t,
  out:
    (fn: (t: number) => number) =>
    (t: number): number =>
      1 - fn(1 - t),
  inOut:
    (fn: (t: number) => number) =>
    (t: number): number =>
      t < 0.5 ? fn(t * 2) / 2 : 1 - fn((1 - t) * 2) / 2,
};

export function interpolate(
  input: number,
  inputRange: readonly number[],
  outputRange: readonly number[],
  options: InterpolateOptions = {},
): number {
  const { extrapolateLeft = "clamp", extrapolateRight = "clamp", easing } = options;
  const len = Math.min(inputRange.length, outputRange.length);
  if (len < 2) {
    throw new Error("interpolate 需要至少两个输入与输出关键点");
  }

  if (input <= inputRange[0]) {
    if (extrapolateLeft === "clamp") {
      return outputRange[0];
    }
  }
  if (input >= inputRange[len - 1]) {
    if (extrapolateRight === "clamp") {
      return outputRange[len - 1];
    }
  }

  let seg = 0;
  for (let i = 0; i < len - 1; i++) {
    if (input >= inputRange[i]) {
      seg = i;
    }
  }
  if (seg > len - 2) {
    seg = len - 2;
  }

  const x0 = inputRange[seg];
  const x1 = inputRange[seg + 1];
  const y0 = outputRange[seg];
  const y1 = outputRange[seg + 1];
  let t = x1 === x0 ? 0 : (input - x0) / (x1 - x0);

  if (extrapolateLeft === "clamp" && input < inputRange[0]) {
    t = 0;
  } else if (extrapolateRight === "clamp" && input > inputRange[len - 1]) {
    t = 1;
  } else if (t > 0 && t < 1) {
    t = easing ? easing(t) : t;
  } else if (t < 0 || t > 1) {
    t = easing ? easing(clamp01(t)) : t;
  }

  return y0 + (y1 - y0) * t;
}

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));
