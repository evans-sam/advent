import { expect, test } from "bun:test";
import { part1, part2 } from "./one";

// Counts: 2×6, 3×5, 4×4, 5×3, 6×2, 7×1. Listed so first-seen order differs from frequency order.
const example = "7 6 6 5 5 5 4 4 4 4 3 3 3 3 3 2 2 2 2 2 2"
    .split(" ")
    .join("\n");

test("part 1 multiplies the three most frequent numbers", () => {
    expect(part1(example)).toBe(2 * 3 * 4);
});

test("part 2 multiplies the three least frequent numbers", () => {
    expect(part2(example)).toBe(5 * 6 * 7);
});
