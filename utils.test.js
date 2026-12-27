import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clamp, lerp, mapRange, randomInt, shuffled, dampFactor, wrapAngle, angleDelta, turnToward } from '../src/utils.js';

test('clamp bounds the value', () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(-3, 0, 10), 0);
  assert.equal(clamp(99, 0, 10), 10);
  assert.throws(() => clamp(1, 10, 0), RangeError);
});

test('lerp interpolates', () => {
  assert.equal(lerp(0, 10, 0), 0);
  assert.equal(lerp(0, 10, 0.5), 5);
  assert.equal(lerp(10, 0, 1), 0);
});

test('mapRange maps and clamps', () => {
  assert.equal(mapRange(50, 0, 100, 0, 1), 0.5);
  assert.equal(mapRange(200, 0, 100, 0, 1), 1);
  assert.equal(mapRange(-50, 0, 100, 0, 1), 0);
  assert.throws(() => mapRange(1, 5, 5, 0, 1), RangeError);
});

test('randomInt stays in range with a fixed rng', () => {
  assert.equal(randomInt(1, 6, () => 0), 1);
  assert.equal(randomInt(1, 6, () => 0.999), 6);
  assert.throws(() => randomInt(6, 1), RangeError);
});

test('shuffled returns a permuted copy without mutating input', () => {
  const input = [1, 2, 3, 4];
  const out = shuffled(input, () => 0);
  assert.deepEqual(input, [1, 2, 3, 4]);
  assert.deepEqual(out.slice().sort(), [1, 2, 3, 4]);
  assert.notDeepEqual(out, input);
});

test('dampFactor is frame-rate independent in shape', () => {
  assert.equal(dampFactor(5, 0), 0);
  const oneStep = dampFactor(5, 0.2);
  const half = dampFactor(5, 0.1);
  // Two half steps should land at the same place as one full step.
  const remaining = (1 - half) * (1 - half);
  assert.ok(Math.abs(1 - remaining - oneStep) < 1e-12);
  assert.throws(() => dampFactor(-1, 0.1), RangeError);
});

test('wrapAngle normalizes to [-PI, PI)', () => {
  assert.ok(Math.abs(wrapAngle(Math.PI * 3) + Math.PI) < 1e-12);
  assert.ok(Math.abs(wrapAngle(0.5) - 0.5) < 1e-12);
  assert.ok(Math.abs(wrapAngle(-Math.PI * 2.5) + Math.PI / 2) < 1e-12);
});

test('angleDelta takes the shortest way around', () => {
  assert.ok(Math.abs(angleDelta(3.0, -3.0) - (Math.PI * 2 - 6)) < 1e-12);
  assert.ok(Math.abs(angleDelta(0, Math.PI / 2) - Math.PI / 2) < 1e-12);
});

test('turnToward caps the step and lands on target', () => {
  assert.ok(Math.abs(turnToward(0, Math.PI / 2, 0.1) - 0.1) < 1e-12);
  assert.ok(Math.abs(turnToward(0, 0.05, 0.1) - 0.05) < 1e-12);
  assert.ok(Math.abs(turnToward(3.1, -3.1, 10) + 3.1) < 1e-12);
  assert.throws(() => turnToward(0, 1, -1), RangeError);
});
