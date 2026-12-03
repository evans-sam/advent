// Extensionless files in ./inputs, imported with { type: "text" }.
declare module "../inputs/*" {
    const content: string;
    export default content;
}
