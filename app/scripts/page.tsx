export const metadata = {
    title: 'Scripts',
    description: 'CVE research and PoC scripts'
}

const repo = "https://github.com/ashkash04/cve-research"

export default async function Page() {
    const response = await fetch(
        'https://api.github.com/repos/ashkash04/cve-research/git/trees/main?recursive=1',
        { next: { revalidate: 3600 }}
    )

    if (!response.ok) {
        return <p>Unable to load repository. <a href={repo}>View on GitHub</a></p>
    }

    const data = await response.json()

    const files: string[] = data.tree
        .map((file: { path: string }) => file.path)
        .filter((path: string) =>
            path.endsWith('/README.md') &&
            path.split('/').length === 3
        )

    const years = Array.from(
        new Set(files.map(path => path.split('/')[0]))
    ).sort().reverse()

    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
                CVE Research
            </h1>

            <p className="mb-6">
                A collection of proof-of-concept scripts and vulnerability research.
            </p>

            <div className="font-mono text-sm space-y-4">
                {years.map(year => (
                    <details key={year} open>
                        <summary className="cursor-pointer font-semibold">
                            {year}/
                        </summary>

                        <div className="ml-5 mt-2 space-y-2">
                            {files
                                .filter(path => path.startsWith(`${year}/`))
                                .map(path => (
                                    <div key={path}>
                                        └──{' '}
                                        <a
                                            href={`${repo}/blob/main/${path}`}
                                            className="hover:underline"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {path.split('/')[1]}
                                        </a>
                                    </div>
                                ))}
                        </div>
                    </details>
                ))}
            </div>

            <p className="mt-8">
                <a href={repo} className="underline">
                    View repository on GitHub
                </a>
            </p>
        </section>
    )
}