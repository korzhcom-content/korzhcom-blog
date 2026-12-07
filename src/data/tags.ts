// Tags are written in the frontmatter as UPPER-KEBAB (Docusaurus era). The URL keeps the
// old form (/blog/tags/asp-net-core); the label is what readers see.
const labels: Record<string, string> = {
    "ASP-NET-CORE": "ASP.NET Core",
    "ASP-NET-IDENTITY": "ASP.NET Identity",
    "ASP-NET_MEMBERSHIP": "ASP.NET Membership",
    "ENTITY-FRAMEWORK": "Entity Framework",
    EASYQUERY: "EasyQuery",
    EASYDATA: "EasyData",
    JAVASCRIPT: "JavaScript",
    TYPESCRIPT: "TypeScript",
    "WEB-SERVICE": "Web service",
    "TOP-LEVEL-STATEMENTS": "Top-level statements",
    CRUD: "CRUD",
    PAGING: "Paging",
    "DATA-FILTERING": "Data filtering",
    "PROJECT-TEMPLATE": "Project template",
    NET: ".NET",
    JAVA: "Java",
    PROGRAMMING: "Programming",
    "DEPENDENCY-INJECTION": "Dependency injection",
    CLAIMS: "Claims",
    "UNIT-TESTING": "Unit testing",
    "INTEGRATION-TESTS": "Integration tests",
    RESOURCES: "Resources",
    "PASSWORD-HASHER": "Password hasher",
    PASSWORD: "Password",
};

export function tagSlug(tag: string): string {
    return tag.toLowerCase().replace(/_/g, "-");
}

export function tagLabel(tag: string): string {
    if (labels[tag]) return labels[tag];
    const words = tag.toLowerCase().replace(/[-_]+/g, " ");
    return words.charAt(0).toUpperCase() + words.slice(1);
}

// Topic chips on the list page, in this order (only those that have posts are shown).
export const featuredTags = ["ASP-NET-CORE", "EASYQUERY", "ENTITY-FRAMEWORK", "ASP-NET-IDENTITY", "TYPESCRIPT", "UNIT-TESTING", "PROGRAMMING"];

// Generated cover tile colours by first tag (posts without a cover image).
export function tileClass(tags: string[]): string {
    const t = tags[0] || "";
    if (t.includes("IDENTITY") || tags.includes("ASP-NET-IDENTITY")) return "g-identity";
    if (t.includes("TEST") || t === "RESOURCES") return "g-test";
    if (t.startsWith("ASP-NET") || t === "NET") return "g-aspnet";
    return "g-prog";
}
