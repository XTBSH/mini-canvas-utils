// Small, dependency-free helpers for canvas mini-games.
// Pure functions only: no DOM, no globals, easy to unit test.

export function clamp(value, min, max) {
  if (min > max) throw new RangeError('clamp: min must be <= max');
  return Math.min(max, Math.max(min, value));
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Map a value from one range to another, clamped to the output range.
export function mapRange(value, inMin, inMax, outMin, outMax) {
  if (inMin === inMax) throw new RangeError('mapRange: input range is empty');
  const t = clamp((value - inMin) / (inMax - inMin), 0, 1);
  return lerp(outMin, outMax, t);
}

// Inclusive random integer. Pass a seeded rng in tests for determinism.
export function randomInt(min, max, rng = Math.random) {
  if (!Number.isInteger(min) || !Number.isInteger(max) || min > max) {
    throw new RangeError('randomInt: need integer min <= max');
  }
  return min + Math.floor(rng() * (max - min + 1));
}

// Fisher-Yates shuffle on a copy; the input array is never mutated.
export function shuffled(items, rng = Math.random) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Frame-rate independent smoothing factor for exponential damping.
// Use as: pos = lerp(pos, target, dampFactor(rate, dtSeconds)).
export function dampFactor(rate, dtSeconds) {
  if (rate < 0 || dtSeconds < 0) throw new RangeError('dampFactor: negative input');
  return 1 - Math.exp(-rate * dtSeconds);
}
