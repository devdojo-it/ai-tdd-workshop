module.exports = {
    default: {
        require: ["./steps/**/*.ts"],
        worldParameters: {},
        import: [],
        format: ["progress"],
        requireModule: ["ts-node/register"],
        world: "./steps/world.ts"
    }
};