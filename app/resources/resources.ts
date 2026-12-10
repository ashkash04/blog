export type Category =
    | "Start Here"
    | "Recon & OSINT"
    | "Network"
    | "Web"
    | "Windows / Active Directory"
    | "Linux / Unix"
    | "Credentials & Authentication"
    | "Exploitation"
    | "Privilege Escalation & Post-Exploitation"
    | "Vulnerabilities and CVEs"
    | "Malware & Reverse Engineering"
    | "Methodology & Standards";

export interface Resource {
    name: string;
    url: string;
    description: string;
    category: Category;
}

export const resources: Resource[] = [
    // 00 - Start Here
    {
        name: "HackTricks",
        url: "https://hacktricks.wiki/en/index.html",
        description: "Comprehensive cybersecurity reference covering vulnerabilities, testing and hardening",
        category: "Start Here"
    },
    {
        name: "Payloads All The Things",
        url: "https://swisskyrepo.github.io/PayloadsAllTheThings/",
        description: "Web application security testing reference",
        category: "Start Here"
    },
    {
        name: "Internal All The Things",
        url: "https://swisskyrepo.github.io/InternalAllTheThings/",
        description: "Internal infrastructure security reference",
        category: "Start Here"
    },
    {
        name: "The Hacker Recipes",
        url: "https://www.thehacker.recipes/",
        description: "Technical documentation on security testing and defensive concepts",
        category: "Start Here"
    },
    {
        name: "Pen Testing Tools Cheat Sheet",
        url: "https://highon.coffee/blog/penetration-testing-tools-cheat-sheet/#reverse-shells",
        description: "Reference for penetration testing tools",
        category: "Start Here"
    },
    {
        name: "OSINT Framework",
        url: "https://osintframework.com/",
        description: "Directory of open-source intelligence resources",
        category: "Start Here"
    },
    {
        name: "MITRE ATT&CK",
        url: "https://attack.mitre.org/",
        description: "Knowledge base of adversary tactics, techniques and procedures",
        category: "Start Here"
    },
    {
        name: "OWASP Cheat Sheet Series",
        url: "https://cheatsheetseries.owasp.org/index.html",
        description: "Practical guidance for secure application development",
        category: "Start Here"
    },

    // 01 - Recon & OSINT
    {
        name: "crt.sh",
        url: "https://crt.sh/",
        description: "Certificate Transparency log search",
        category: "Recon & OSINT"
    },
    {
        name: "DNSDumpster",
        url: "https://dnsdumpster.com/",
        description: "DNS records and domain research",
        category: "Recon & OSINT"
    },
    {
        name: "ViewDNS.info",
        url: "https://viewdns.info/",
        description: "Domain and IP address lookup tools",
        category: "Recon & OSINT"
    },
    {
        name: "ICANN Lookup",
        url: "https://lookup.icann.org/en",
        description: "Domain registration information lookup",
        category: "Recon & OSINT"
    },
    {
        name: "MXToolbox",
        url: "https://mxtoolbox.com/",
        description: "DNS, mail server and network diagnostics",
        category: "Recon & OSINT"
    },
    {
        name: "Domain.glass",
        url: "https://domain.glass/",
        description: "Domain, DNS and WHOIS information",
        category: "Recon & OSINT"
    },
    {
        name: "Whois.com",
        url: "https://www.whois.com/whois/",
        description: "WHOIS lookup for domains and IP addresses",
        category: "Recon & OSINT"
    },
    {
        name: "Shodan",
        url: "https://www.shodan.io/",
        description: "Search engine for internet-connected devices",
        category: "Recon & OSINT"
    },
    {
        name: "Censys",
        url: "https://search.censys.io/",
        description: "Internet infrastructure and certificate search",
        category: "Recon & OSINT"
    },
    {
        name: "Wayback Machine",
        url: "https://web.archive.org/",
        description: "Historical archive of websites",
        category: "Recon & OSINT"
    },
    {
        name: "GrayhatWarfare",
        url: "https://buckets.grayhatwarfare.com/",
        description: "Public cloud storage research directory",
        category: "Recon & OSINT"
    },
    {
        name: "HackerOne Opportunities",
        url: "https://hackerone.com/opportunities/all",
        description: "Directory of vulnerability disclosure and bug bounty programs",
        category: "Recon & OSINT"
    },

    // 02 - Network
    {
        name: "Nmap Reference Guide",
        url: "https://nmap.org/book/man.html",
        description: "Official Nmap documentation",
        category: "Network"
    },
    {
        name: "Nmap NSE Documentation",
        url: "https://nmap.org/nsedoc/scripts/",
        description: "Reference for Nmap Scripting Engine scripts",
        category: "Network"
    },
    {
        name: "WPScan",
        url: "https://wpscan.com/",
        description: "WordPress security scanner and vulnerability database",
        category: "Network"
    },
    {
        name: "IANA ICMP Parameters",
        url: "https://www.iana.org/assignments/icmp-parameters/icmp-parameters.xhtml#icmp-parameters-codes-3",
        description: "Registry of ICMP message types and codes",
        category: "Network"
    },
    {
        name: "Default TTL Values",
        url: "https://subinsb.com/default-device-ttl-values/",
        description: "Reference for default IP TTL values across operating systems",
        category: "Network"
    },
    {
        name: "IANA",
        url: "https://www.iana.org/",
        description: "Internet protocol, port number and parameter registries",
        category: "Network"
    },
    {
        name: "OID Repository",
        url: "https://oid-base.com/",
        description: "Object identifier reference database",
        category: "Network"
    },
    {
        name: "Well-known URI",
        url: "https://en.wikipedia.org/wiki/Well-known_URI",
        description: "Overview of well-known URI conventions",
        category: "Network"
    },
    {
        name: "Hurricane Electric BGP Toolkit",
        url: "https://bgp.he.net/",
        description: "BGP, autonomous system and IP routing information",
        category: "Network"
    },

    // 03 - Web
    {
        name: "OWASP Top 10:2025",
        url: "https://owasp.org/Top10/2025/",
        description: "OWASP Top 10 web application security risks",
        category: "Web"
    },
    {
        name: "IANA Well-Known URIs",
        url: "https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml",
        description: "Official registry of well-known URI suffixes",
        category: "Web"
    },
    {
        name: "MDN Common Media Types",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/MIME_types/Common_types",
        description: "Reference for common HTTP MIME types",
        category: "Web"
    },
    {
        name: "UserAgentString.com",
        url: "https://useragentstring.com/",
        description: "User agent string information and identification",
        category: "Web"
    },
    {
        name: "MySQL INFORMATION_SCHEMA",
        url: "https://dev.mysql.com/doc/refman/5.7/en/general-information-schema-tables.html",
        description: "MySQL documentation for database metadata tables",
        category: "Web"
    },
    {
        name: "JavaScript Obfuscator",
        url: "https://obfuscator.io/dashboard",
        description: "Online JavaScript code obfuscation tool",
        category: "Web"
    },
    {
        name: "jsconsole",
        url: "https://jsconsole.com/",
        description: "Browser-based JavaScript console",
        category: "Web"
    },
    {
        name: "Prettier Playground",
        url: "https://prettier.io/playground/",
        description: "Interactive code formatting playground",
        category: "Web"
    },

    // 04 - Windows / Active Directory
    {
        name: "The Hacker Recipes",
        url: "https://www.thehacker.recipes/",
        description: "Technical reference for Active Directory and other security topics",
        category: "Windows / Active Directory"
    },
    {
        name: "WADComs",
        url: "https://wadcoms.github.io/",
        description: "Windows and Active Directory security command reference",
        category: "Windows / Active Directory"
    },
    {
        name: "hausec",
        url: "https://hausec.com/",
        description: "Security research and technical articles",
        category: "Windows / Active Directory"
    },
    {
        name: "Impacket Documentation",
        url: "https://www.impacket.wiki/",
        description: "Documentation for Impacket network protocol tools",
        category: "Windows / Active Directory"
    },
    {
        name: "PowerSploit",
        url: "https://powersploit.readthedocs.io/en/latest/",
        description: "PowerShell security research framework documentation",
        category: "Windows / Active Directory"
    },
    {
        name: "Windows Commands",
        url: "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands",
        description: "Official Windows command-line reference",
        category: "Windows / Active Directory"
    },
    {
        name: "PowerShell Module Browser",
        url: "https://learn.microsoft.com/en-us/powershell/module/",
        description: "Official PowerShell module and cmdlet documentation",
        category: "Windows / Active Directory"
    },
    {
        name: "Microsoft Update Catalog",
        url: "https://www.catalog.update.microsoft.com/Home.aspx",
        description: "Microsoft software updates and drivers",
        category: "Windows / Active Directory"
    },
    {
        name: "NetExec",
        url: "https://www.netexec.wiki/",
        description: "Documentation for the NetExec security assessment framework",
        category: "Windows / Active Directory"
    },
    {
        name: "SS64",
        url: "https://ss64.com/",
        description: "Command-line reference for Windows, Linux and other systems",
        category: "Windows / Active Directory"
    },

    // 05 - Linux / Unix
    {
        name: "Hyperpolyglot Unix Shells",
        url: "https://hyperpolyglot.org/unix-shells",
        description: "Comparison of syntax and features across Unix shells",
        category: "Linux / Unix"
    },
    {
        name: "A List of Linux ls Commands",
        url: "https://www.timandpaige.com/technology/a-list-of-linux-ls-commands",
        description: "Examples and explanations of the Linux ls command",
        category: "Linux / Unix"
    },

    // 06 - Credentials & Authentication
    {
        name: "Hashcat Example Hashes",
        url: "https://hashcat.net/wiki/doku.php?id=example_hashes",
        description: "Reference for supported hash formats and examples",
        category: "Credentials & Authentication"
    },
    {
        name: "Openwall Sample Hashes",
        url: "https://openwall.info/wiki/john/sample-hashes",
        description: "Sample password hash encodings",
        category: "Credentials & Authentication"
    },
    {
        name: "DeHashed",
        url: "https://app.dehashed.com/search",
        description: "Data breach exposure lookup service",
        category: "Credentials & Authentication"
    },
    {
        name: "Hashes.com",
        url: "https://hashes.com/en/decrypt/hash",
        description: "Online hash lookup service",
        category: "Credentials & Authentication"
    },
    {
        name: "Weakpass",
        url: "https://weakpass.com/",
        description: "Password security research datasets",
        category: "Credentials & Authentication"
    },

    // 07 - Exploitation
    {
        name: "Exploit Database",
        url: "https://www.exploit-db.com/",
        description: "Archive of publicly documented vulnerabilities and proofs of concept",
        category: "Exploitation"
    },
    {
        name: "Rapid7 Vulnerability & Exploit Database",
        url: "https://www.rapid7.com/db/",
        description: "Vulnerability and security research database",
        category: "Exploitation"
    },
    {
        name: "Reverse Shell Generator",
        url: "https://www.revshells.com/",
        description: "Online reverse shell reference tool",
        category: "Exploitation"
    },
    {
        name: "CVE Details",
        url: "https://www.cvedetails.com/?utm_source=hackdb.com&utm_medium=referral&utm_campaign=navigation",
        description: "Database of CVEs and vulnerability information",
        category: "Exploitation"
    },
    {
        name: "Binary Exploitation Fundamentals",
        url: "https://pathogenickatt.github.io/notes/binary-exploitation/",
        description: "Educational notes on binary security fundamentals",
        category: "Exploitation"
    },

    // 08 - Privilege Escalation & Post-Exploitation
    {
        name: "GTFOBins",
        url: "https://gtfobins.org/",
        description: "Reference for Unix binary security behavior",
        category: "Privilege Escalation & Post-Exploitation"
    },
    {
        name: "LOLBAS",
        url: "https://lolbas-project.github.io/",
        description: "Reference for Windows binaries, scripts and libraries with security implications",
        category: "Privilege Escalation & Post-Exploitation"
    },
    {
        name: "Impacket",
        url: "https://github.com/fortra/impacket",
        description: "Python library for working with network protocols",
        category: "Privilege Escalation & Post-Exploitation"
    },
    {
        name: "PowerSploit",
        url: "https://powersploit.readthedocs.io/en/latest/",
        description: "PowerShell security research framework documentation",
        category: "Privilege Escalation & Post-Exploitation"
    },

    // 09 - Vulnerabilities and CVEs
    {
        name: "CVE",
        url: "https://www.cve.org/",
        description: "Official Common Vulnerabilities and Exposures catalog",
        category: "Vulnerabilities and CVEs"
    },
    {
        name: "National Vulnerability Database (NVD)",
        url: "https://nvd.nist.gov/",
        description: "NIST database of vulnerability information",
        category: "Vulnerabilities and CVEs"
    },
    {
        name: "NVD CVSS v3 Calculator",
        url: "https://nvd.nist.gov/vuln-metrics/cvss/v3-calculator",
        description: "Calculator for CVSS version 3 severity scores",
        category: "Vulnerabilities and CVEs"
    },
    {
        name: "SentinelOne Vulnerability Database",
        url: "https://www.sentinelone.com/vulnerability-database/",
        description: "Vulnerability information and research",
        category: "Vulnerabilities and CVEs"
    },
    {
        name: "Rapid7 Vulnerability & Exploit Database",
        url: "https://www.rapid7.com/db/",
        description: "Vulnerability and security research database",
        category: "Vulnerabilities and CVEs"
    },
    {
        name: "Exploit Database",
        url: "https://www.exploit-db.com/",
        description: "Archive of publicly documented vulnerabilities and proofs of concept",
        category: "Vulnerabilities and CVEs"
    },

    // 10 - Malware & Reverse Engineering
    {
        name: "UnPacker",
        url: "https://matthewfl.com/unPacker.html",
        description: "Online JavaScript unpacking tool",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "Malpedia",
        url: "https://malpedia.caad.fkie.fraunhofer.de/families",
        description: "Malware family encyclopedia",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "FileInfo",
        url: "https://fileinfo.com/",
        description: "File extension and format database",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "List of File Signatures",
        url: "https://en.wikipedia.org/wiki/List_of_file_signatures",
        description: "Reference for file magic bytes and signatures",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "VirusTotal",
        url: "https://www.virustotal.com/gui/home/upload",
        description: "File and URL security analysis service",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "Understanding PE, ELF, and Mach-O",
        url: "https://inventivehq.com/blog/executable-file-formats-guide",
        description: "Guide to common executable file formats",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "Explorer Suite",
        url: "https://ntcore.com/explorer-suite/",
        description: "Tools for inspecting Windows PE files",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "NTInfo",
        url: "https://ntinfo.biz/",
        description: "Windows internals and system information resources",
        category: "Malware & Reverse Engineering"
    },
    {
        name: "x64dbg",
        url: "https://x64dbg.com/",
        description: "Open-source debugger for Windows executables",
        category: "Malware & Reverse Engineering"
    },

    // 15 - Methodology & Standards
    {
        name: "PTES",
        url: "https://app.readthedocs.org/projects/pentest-standard/downloads/pdf/latest/",
        description: "Penetration Testing Execution Standard documentation",
        category: "Methodology & Standards"
    },
    {
        name: "OSSTMM 3",
        url: "https://www.isecom.org/OSSTMM.3.pdf",
        description: "Open Source Security Testing Methodology Manual",
        category: "Methodology & Standards"
    },
    {
        name: "OWASP Web Security Testing Guide",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        description: "Methodology for web application security testing",
        category: "Methodology & Standards"
    },
    {
        name: "MITRE ATT&CK",
        url: "https://attack.mitre.org/",
        description: "Knowledge base of adversary tactics, techniques and procedures",
        category: "Methodology & Standards"
    },
];