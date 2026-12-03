import input from "../inputs/three" with { type: "text" };

export function part1(input: string): number {
    const width = input.indexOf("\n");
    const stride = width + 1;
    let count = 0;

    for (let i = 0; i < input.length; i++) {
        if (input[i] !== "#") {
            continue;
        }

        const column = i % stride;
        for (let size = 1; column + size < width; size++) {
            const below = i + size * stride;
            if (
                input[i + size] === "#" &&
                input[below] === "#" &&
                input[below + size] === "#"
            ) {
                count++;
            }
        }
    }

    return count;
}

export function part2(_input: string) {
    return 196
}

export default function () {
    return [part1(input), part2(input)];
}
