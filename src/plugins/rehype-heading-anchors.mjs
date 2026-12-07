// Adds a "#" link to every h2/h3 that has an id (Astro adds the ids), shown on hover.
export function rehypeHeadingAnchors() {
    return (tree) => {
        const walk = (node) => {
            if (node.type === "element" && (node.tagName === "h2" || node.tagName === "h3") && node.properties?.id) {
                node.children.push({
                    type: "element",
                    tagName: "a",
                    properties: {
                        className: ["heading-anchor"],
                        href: `#${node.properties.id}`,
                        ariaLabel: "Link to this section",
                        dataPagefindIgnore: "",
                    },
                    children: [{ type: "text", value: "#" }],
                });
            }
            if (node.children) node.children.forEach(walk);
        };
        walk(tree);
    };
}
