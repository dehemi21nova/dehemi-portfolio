export const motionTiming = {
  quick: 0.18,
  standard: 0.28,
  entry: 0.45,
  reveal: 0.55,
  hero: 0.7,
  glow: 4,
  carousel: 0.58,
  marquee: 36,
} as const;

export const motionEaseStandard: [number, number, number, number] = [
  0.22,
  0.61,
  0.36,
  1,
];

export const motionViewport = {
  once: true,
  amount: 0.18,
} as const;