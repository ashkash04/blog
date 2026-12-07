export type Category = "Start Here" | "Web";

export interface Resource {
    name: string;
    url: string;
    description: string;
    category: Category;
}

export const resources: Resource[] = [
    {
        name: "HackTricks",
        url: "https://hacktricks.wiki/en/index.html",
        description: "Huge resource of exploits, hardening, analysis, etc",
        category: "Start Here"
    },
    {
        name: "Payloads All The Things",
        url: "https://swisskyrepo.github.io/PayloadsAllTheThings/",
        description: "Useful payloads and bypasses for Web Application Security",
        category: "Start Here"
    },
    {
        name: "Internal All The Things",
        url: "https://swisskyrepo.github.io/InternalAllTheThings/",
        description: "Useful cheatsheets",
        category: "Start Here"
    },
    {
        name: "MITRE ATT&CK",
        url: "https://attack.mitre.org/",
        description: "Knowledge base of adversary TTPs",
        category: "Start Here"
    },
    {
        name: "OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/index.html",
        description: "OWASP cheat sheet series project",
        category: "Start Here"
    },
    {
        name: "OWASP Top 10:2025",
        url: "https://top10.owasp.org/2025/",
        description: "OWASP Top 10 web-app security risks",
        category: "Web"
    },
    {
        name: "Nmap Reference Guide",
        url: "https://nmap.org/book/man.html",
        description: "Nmap docs",
        category: "Web"
    },
    {
        name: "User Agent String.com",
        url: "https://useragentstring.com/",
        description: "Explains user agent strings",
        category: "Web"
    }
]