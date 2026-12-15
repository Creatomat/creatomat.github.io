module.exports = function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.ignores.add("instructions/**");

    return {
        dir: {
            input: ".",
            output: "_site"
        }
    };
};