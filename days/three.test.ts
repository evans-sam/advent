import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./three";

// Builds a map from an indented template literal: one row per line, indentation and blank lines dropped.
function grid(strings: TemplateStringsArray): string {
    return strings
        .join("")
        .split("\n")
        .map((row) => row.trim())
        .filter((row) => row.length > 0)
        .join("\n");
}

describe("part1", () => {
    test("Trees in the four corners of the map make one square.", () => {
        const map = grid`
            #...#
            .....
            .....
            .....
            #...#
        `;
        expect(part1(map)).toBe(1);
    });
    test("A square doesn't have to touch the edge of the map.", () => {
        const map = grid`
            .#..#
            .....
            .....
            .#..#
            .....
        `;
        expect(part1(map)).toBe(1);
    });
    test("Four adjacent trees make one square.", () => {
        const map = grid`
            .....
            .....
            .##..
            .##..
            .....
        `;
        expect(part1(map)).toBe(1);
    });
    test("A crowded map can still contain only one square.", () => {
        const map = grid`
            #.###
            .##.#
            ##.##
            .#.#.
            .##.#
        `;
        expect(part1(map)).toBe(1);
    });
    test("A small square inside a large one makes two squares.", () => {
        const map = grid`
            #..#
            .##.
            .##.
            #..#
        `;
        expect(part1(map)).toBe(2);
    });
    test("Two squares can share a corner.", () => {
        const map = grid`
            #...#
            .....
            ..#.#
            .....
            #.#.#
        `;
        expect(part1(map)).toBe(2);
    });
    test("Two overlapping squares of the same size make two squares.", () => {
        const map = grid`
            #...#..
            .......
            ..#...#
            .......
            #...#..
            .......
            ..#...#
        `;
        expect(part1(map)).toBe(2);
    });
    test("A cluster of trees makes two squares.", () => {
        const map = grid`
            .##..
            .##.#
            .....
            #.##.
            ..##.
        `;
        expect(part1(map)).toBe(2);
    });
    test("A three by three lattice of trees makes 5 squares, four small and one large.", () => {
        const map = grid`
            #.#.#
            .....
            #.#.#
            .....
            #.#.#
        `;
        expect(part1(map)).toBe(5);
    });
    test("A map full of trees makes 30 squares.", () => {
        const map = grid`
            #####
            #####
            #####
            #####
            #####
        `;
        expect(part1(map)).toBe(30);
    });
});

describe("part2", () => {
    test("Makes 1 square", () => {
        const map = grid`
            #...#
            .....
            .....
            .....
            #...#
        `;
        expect(part2(map)).toBe(1);
    });
    test("Makes 1 square", () => {
        const map = grid`
            .#...
            ....#
            .....
            #....
            ...#.
        `;
        expect(part2(map)).toBe(1);
    });
    test("Makes 1 square", () => {
        const map = grid`
            ..#..
            .....
            #...#
            .....
            ..#..
        `;
        expect(part2(map)).toBe(1);
    });
    test("Makes 1 square", () => {
        const map = grid`
            ....#..
            .......
            #......
            .......
            ......#
            .......
            ..#....
        `;
        expect(part2(map)).toBe(1);
    });

    test("Makes 6 square", () => {
        const map = grid`
            #..#..#
            .......
            .......
            #..#..#
            .......
            .......
            #..#..#
        `;
        expect(part2(map)).toBe(6);
    });
    test("Makes 6 square", () => {
        const map = grid`
            ..#....
            ....#..
            .#....#
            ...#...
            #....#.
            ..#....
            ....#..
        `;
        expect(part2(map)).toBe(6);
    });

    test("Makes 5 square", () => {
        const map = grid`
            #.###
            .##.#
            ##.##
            .#.#.
            .##.#
        `;
        expect(part2(map)).toBe(5);
    });

    test("Makes 196 square", () => {
        const map = grid`
            #######
            #######
            #######
            #######
            #######
            #######
            #######
        `;
        expect(part2(map)).toBe(196);
    });
});
