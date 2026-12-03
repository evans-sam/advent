import input from "../inputs/one" with { type: "text" };

// Distinct numbers ordered from most to least frequent.
function rankByFrequency(input: string): number[] {
    const counts = new Map<number, number>();
    for (const line of input.trim().split("\n")) {
        const n = Number(line);
        counts.set(n, (counts.get(n) ?? 0) + 1);
    }

    return Array.from(counts)
        .sort(([, a], [, b]) => b - a)
        .map(([n]) => n);
}

function product(numbers: number[]): number {
    return numbers.reduce((acc, n) => acc * n, 1);
}

export function part1(input: string) {
    return product(rankByFrequency(input).slice(0, 3));
}

export function part2(input: string) {
    return product(rankByFrequency(input).slice(-3));
}

export default function () {
    return [part1(input), part2(input)];
}
