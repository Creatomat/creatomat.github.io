const markdownIt = require("markdown-it");

module.exports = function(eleventyConfig) {
    const md = markdownIt({ html: false, breaks: true, linkify: true });

    eleventyConfig.addFilter("markdown", (content) => md.render(content || ""));
    eleventyConfig.addFilter("markdownInline", (content) => md.renderInline(content || ""));
    eleventyConfig.addPassthroughCopy("assets");
    eleventyConfig.ignores.add("instructions/**");

    return {
        dir: {
            input: ".",
            output: "_site"
        }
    };
};
