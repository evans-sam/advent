import { describe, expect, test } from "bun:test";
import { part1, part2 } from "./two";

describe("part1", () => {
    test("A robot with program roygbv would travel a total distance of 11.", () => {
        expect(part1("roygbv")).toBe(11);
    });
    test("A robot with program vbgyor would travel a total distance of 30.", () => {
        expect(part1("vbgyor")).toBe(30);
    });
    test("A robot with program vvvvvv would travel a total distance of 35.", () => {
        expect(part1("vvvvvv")).toBe(35);
    });
});

describe("part2", () => {
    test("The program vrvbvg could be rearranged into rvvvbg, a total distance of 33.", () => {
        expect(part2("vrvbvg")).toBe(33);
    });
    test("The program groovyyoyo could be rearranged for a total distance of 55.", () => {
        expect(part2("groovyyoyo")).toBe(55);
    });
    test("The program roygbvroygbvroygbv could be rearranged for a total distance of 103.", () => {
        expect(part2("roygbvroygbvroygbv")).toBe(103);
    });
});
