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

// Squares at any angle. Each one is counted once, from the corner whose clockwise
// edge to the next tree points right and not up.
export function part2(input: string): number {
    const width = input.indexOf("\n");
    const stride = width + 1;
    const isTree = (row: number, column: number) =>
        row >= 0 &&
        column >= 0 &&
        column < width &&
        input[row * stride + column] === "#";

    const trees: [row: number, column: number][] = [];
    for (let i = 0; i < input.length; i++) {
        if (input[i] === "#") {
            trees.push([Math.floor(i / stride), i % stride]);
        }
    }

    let count = 0;
    for (const [row, column] of trees) {
        for (const [nextRow, nextColumn] of trees) {
            const down = nextRow - row;
            const right = nextColumn - column;
            if (down < 0 || right < 1) {
                continue;
            }

            if (
                isTree(nextRow + right, nextColumn - down) &&
                isTree(row + right, column - down)
            ) {
                count++;
            }
        }
    }

    return count;
}

export default function () {
    return [part1(input), part2(input)];
}
