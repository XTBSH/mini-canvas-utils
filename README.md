# mini-canvas-utils

Small, dependency-free helpers I keep re-writing in canvas mini-games.
Pure functions only — no DOM, no globals — so everything is unit-testable
with plain Node.

## Helpers

- `clamp(value, min, max)` — bound a value to a range
- `lerp(a, b, t)` — linear interpolation
- `mapRange(value, inMin, inMax, outMin, outMax)` — remap between ranges, clamped
- `randomInt(min, max, rng?)` — inclusive random integer; inject `rng` for tests
- `shuffled(items, rng?)` — Fisher-Yates shuffle on a copy, input untouched
- `dampFactor(rate, dtSeconds)` — frame-rate independent smoothing factor
- `wrapAngle(angle)` / `angleDelta(from, to)` — heading math in [-PI, PI)
- `turnToward(current, target, maxStep)` — capped shortest-path turning

## Usage

```js
import { clamp, dampFactor, lerp, turnToward } from './src/utils.js';

// Smooth-follow a target regardless of frame rate:
player.x = lerp(player.x, target.x, dampFactor(8, dt));
player.hp = clamp(player.hp, 0, player.maxHp);
// Smooth turning, capped per frame:
player.heading = turnToward(player.heading, targetHeading, 6 * dt);
```

## Tests

```bash
npm test   # node --test, no dependencies to install
```
