/**
 * SMIL defaults to linear interpolation, which makes every "breathing"
 * loop feel mechanical. `eased()` returns the attributes for an
 * ease-in-out spline between each pair of values:
 *
 *   <animate attributeName="opacity" {...eased([0.4, 1, 0.4])} dur="3s" />
 *
 * Pass `keyTimes` to space the values unevenly (defaults to even).
 */
const EASE_IN_OUT = "0.45 0 0.55 1";

export function eased(
  values: Array<number | string>,
  keyTimes?: number[],
  spline: string = EASE_IN_OUT
) {
  const n = values.length;
  const times = keyTimes ?? values.map((_, i) => i / (n - 1));
  return {
    values: values.join(";"),
    keyTimes: times.map((t) => +t.toFixed(4)).join(";"),
    calcMode: "spline" as const,
    keySplines: Array(n - 1).fill(spline).join(";"),
  };
}

/** Expo-out, for things that should land softly (ripples, arrivals). */
export const EASE_OUT = "0.16 1 0.3 1";
