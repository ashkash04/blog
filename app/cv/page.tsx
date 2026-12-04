
export const metadata = {
    title: 'CV',
    description: 'Curriculum Vitae',
}

export default function Page() {
    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
                Curriculum Vitae
            </h1>

            <p className="mb-8">
                <a href="/Ashwin_Kashyap_CV.pdf" className="underline" target="_blank" rel="noopener noreferrer">
                    Download PDF
                </a>
            </p>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Education
            </h2>

            <div className="mb-6">
                <div className="flex justify-between flex-wrap">
                    <strong>Western University</strong>
                    <span>London, Ontario, Canada</span>
                </div>
                <div className="flex justify-between flex-wrap text-sm italic">
                    <span>BSc, Honours Specialization in Computer Science</span>
                    <span>Sept 2022 – Oct 2026</span>
                </div>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Recipient of the <strong>Western Admission Scholarship</strong> and{' '}
                        <strong>International Learning Award</strong>; named to the{' '}
                        <strong>Dean's Honour List</strong>.
                    </li>
                    <li>
                        Relevant coursework: Computer Networks, Distributed Systems,
                        Machine Learning, Software Engineering, and Computer Organization.
                    </li>
                </ul>
            </div>

            <div className="mb-8">
                <div className="flex justify-between flex-wrap">
                    <strong>Nagoya Institute of Technology</strong>
                    <span>Nagoya, Japan</span>
                </div>
                <div className="flex justify-between flex-wrap text-sm italic">
                    <span>Visiting Student — Laboratory of Prof. Shohei Kato</span>
                    <span>Sept 2024 – Aug 2025</span>
                </div>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Completed graduate-level study in machine learning, deep
                        learning for security, network security, and cryptography.
                    </li>
                    <li>
                        Participated in weekly seminars with graduate students,
                        presenting and discussing published research in artificial
                        intelligence and cybersecurity.
                    </li>
                </ul>
            </div>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Research Experience
            </h2>

            <div className="mb-8">
                <div className="flex justify-between flex-wrap">
                    <strong>Undergraduate Honours Thesis</strong>
                    <span>Western University</span>
                </div>
                <div className="flex justify-between flex-wrap text-sm italic">
                    <span>Advisor: Prof. Zubair Fadlullah</span>
                    <span>May 2026 – Aug 2026</span>
                </div>

                <p className="font-semibold mt-3 mb-2">
                    Evaluating Communication Topologies in Decentralized Federated
                    Learning Under Heterogeneous Data Distributions
                </p>

                <p className="text-sm mb-3">
                    <a
                        className="underline"
                        href="https://github.com/ashkash04/dfl-topology-thesis/blob/main/dfl_topology_thesis.pdf"
                    >
                        Thesis
                    </a>
                    {' | '}
                    <a
                        className="underline"
                        href="https://github.com/ashkash04/dfl-topology-thesis"
                    >
                        Code and experimental results
                    </a>
                </p>

                <ul className="list-disc pl-5 space-y-1">
                    <li>
                        Developed a PyTorch simulation framework for decentralized
                        federated learning with ten Fashion-MNIST clients, comparing
                        line, ring, star, hybrid, and fully connected mesh topologies
                        under Dirichlet-controlled data heterogeneity.
                    </li>
                    <li>
                        Conducted <strong>210 experimental runs</strong> across five
                        decentralized topologies and two centralized FedAvg baselines,
                        three heterogeneity levels, ten random seeds, and 50
                        communication rounds per run.
                    </li>
                    <li>
                        Implemented Metropolis-weighted peer-to-peer model aggregation
                        and evaluated mean and worst-client accuracy, convergence,
                        spectral gap, and communication cost against matched
                        centralized baselines.
                    </li>
                    <li>
                        Under highly non-IID data (α = 0.1), measured{' '}
                        <strong>
                            86.34% mean final test accuracy for mesh versus 58.00%
                            for star
                        </strong>
                        , with 90 versus 18 model transmissions per round,
                        quantifying the accuracy–communication tradeoff.
                    </li>
                    <li>
                        Found that spectral gap did not consistently predict accuracy
                        under heterogeneous data: the star topology underperformed
                        line and hybrid configurations despite its larger spectral gap.
                    </li>
                </ul>
            </div>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Technical Skills &amp; Certifications
            </h2>

            <div className="mb-8 space-y-2">
                <p>
                    <strong>Programming &amp; scripting:</strong>{' '}
                    Python, C++, Bash, PowerShell
                </p>
                <p>
                    <strong>Machine learning:</strong>{' '}
                    PyTorch; federated learning simulation and experimental evaluation
                </p>
                <p>
                    <strong>Systems &amp; infrastructure:</strong>{' '}
                    Linux, Windows, Active Directory, Docker, VMware
                </p>
                <p>
                    <strong>Networking:</strong>{' '}
                    TCP/IP, routing, DNS, DHCP, NAT
                </p>
                <p>
                    <strong>Security tools:</strong>{' '}
                    Wireshark, Nmap, Burp Suite, NetExec, Impacket
                </p>
                <p>
                    <strong>Certifications:</strong>{' '}
                    Cisco CCNA (2026); CompTIA Security+ (2026)
                </p>
            </div>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Industry Experience
            </h2>

            <div className="mb-8">
                <div className="flex justify-between flex-wrap">
                    <strong>Honda of Canada Manufacturing</strong>
                    <span>Alliston, Ontario, Canada</span>
                </div>
                <div className="flex justify-between flex-wrap text-sm italic">
                    <span>Network Engineer Intern</span>
                    <span>Apr 2023 – Sept 2023</span>
                </div>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Supported enterprise network infrastructure in a high-volume
                        automotive manufacturing environment, assisting with the
                        operation and maintenance of Cisco switches, routers, and
                        network connectivity across production and administrative systems.
                    </li>
                    <li>
                        Troubleshot network connectivity issues involving Cisco
                        switching and routing infrastructure, examining interface
                        status, VLAN configurations, IP addressing, and routing
                        paths to isolate faults and identify potential causes of
                        service disruption.
                    </li>
                    <li>
                        Assisted with network monitoring and incident response by
                        investigating interface errors, connectivity failures, and
                        abnormal network behaviour, escalating complex hardware and
                        configuration issues to senior network engineers.
                    </li>
                    <li>
                        Performed connectivity diagnostics using tools such as ping,
                        traceroute, and Cisco IOS diagnostic commands, gathering
                        technical evidence to support root-cause analysis and
                        coordinated incident resolution.
                    </li>
                    <li>
                        Maintained incident records and technical documentation,
                        communicating diagnostic findings and troubleshooting results
                        across IT teams while following established change-control
                        procedures to minimize disruption to manufacturing operations.
                    </li>
                </ul>
            </div>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Cybersecurity &amp; Networking Projects
            </h2>

            <div className="mb-6">
                <strong>Active Directory Security Lab</strong>
                <p className="text-sm italic">
                    Windows Server, Windows 11, VMware
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Built a virtualized Windows domain with Active Directory
                        Domain Services, domain-joined clients, DNS, user and group
                        management, and administrative policies.
                    </li>
                    <li>
                        Practiced domain enumeration, Windows authentication testing,
                        credential attacks, privilege escalation, and SMB/RDP access
                        in a controlled lab environment.
                    </li>
                    <li>
                        Examined Kerberos and NTLM authentication, Windows credential
                        storage, access tokens, services, and privilege boundaries
                        through hands-on security exercises.
                    </li>
                </ul>
            </div>

            <div className="mb-8">
                <strong>Networking &amp; Security Homelab</strong>
                <p className="text-sm italic">
                    Linux, Windows, VMware, Docker
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Built and maintained a multi-system lab combining Linux and
                        Windows hosts, virtual machines, Docker containers, and
                        routing infrastructure for network and security experimentation.
                    </li>
                    <li>
                        Configured and troubleshot IPv4 addressing, subnetting,
                        static routes, DNS, DHCP, NAT, and virtual interfaces;
                        used Wireshark to analyze protocol behaviour and diagnose
                        connectivity issues.
                    </li>
                    <li>
                        Practiced network pivoting and tunneling across multiple
                        routed subnets using SSH dynamic forwarding, proxychains,
                        Chisel, and Ligolo-ng in authorized lab environments.
                    </li>
                    <li>
                        Administered Linux storage, permissions, services, networking,
                        SSH access, package management, and virtualization settings
                        from the command line.
                    </li>
                </ul>
            </div>

            <h2 className="font-semibold text-xl mb-4 tracking-tighter">
                Leadership
            </h2>

            <div className="mb-8">
                <div className="flex justify-between flex-wrap">
                    <strong>Japanese Students' Association at Western</strong>
                    <span>Western University</span>
                </div>
                <div className="flex justify-between flex-wrap text-sm italic">
                    <span>Academic President</span>
                    <span>Apr 2023 – May 2026</span>
                </div>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>
                        Led academic programming for an organization of{' '}
                        <strong>150+ active members</strong>, organizing study
                        programs, mentoring, seminars, and academic events with
                        executive members and university administration.
                    </li>
                    <li>
                        Supported Canadian–Japanese academic and cultural exchange
                        and helped organize events attended by hundreds of participants.
                    </li>
                </ul>
            </div>
        </section>
    )
}
