# advent2026

```bash
bun install
```

Each day is `days/<word>.ts` (`one`, `two`, ...) with its input in `inputs/<word>` and tests in `days/<word>.test.ts`. A day exports `input`, `part1`, and `part2`.

Run every day, or one:

```bash
bun start
bun start one
```

Run every test, or one day's:

```bash
bun test
bun test days/one.test.ts
```
