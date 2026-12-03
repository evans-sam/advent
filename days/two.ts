import input from "../inputs/two" with { type: "text" };

const waypoints = "roygbv";

export function part1(input: string): number {
    let distance = 0;
    let waypointIndex = 0;
    for (const next of input.trim()) {
        do {
            waypointIndex = (waypointIndex + 1) % waypoints.length;
            distance++;
        } while (waypoints[waypointIndex] !== next);
    }

    return distance;
}

const longestOrder = "rvbgyo";

export function part2(input: string): number {
    const arranged = [...input.trim()]
        .sort((a, b) => longestOrder.indexOf(a) - longestOrder.indexOf(b))
        .join("");

    return part1(arranged);
}

export default function () {
    return [part1(input), part2(input)];
}
