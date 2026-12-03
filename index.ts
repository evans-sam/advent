import * as days from "./days";

const only = Bun.argv[2];

for (const [name, run] of Object.entries(days)) {
    if (only && name !== only) {
        continue;
    }
    const start = performance.now();
    const outputs = [run()].flat();
    const ms = (performance.now() - start).toFixed(2);
    console.log(`${name}  (${ms} ms)`);
    for (const output of outputs) {
        console.log(`  ${output ?? "not done"}`);
    }
}
