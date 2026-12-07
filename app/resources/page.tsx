import ResourceList from 'app/resources/ResourceList'

export const metadata = {
    title: 'Resources',
    description: 'Collection of useful technical resources',
}

export default function Page() {
    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">
                Resources
            </h1>
            <p className="mb-8">
                Over time, I've accumulated a collection of bookmarks covering various areas of cybersecurity, computer science, and software development. Rather than keeping these sites buried in my
                browser, I thought I'd organize them into a publicly accessible list that others might also find useful.
            </p>
            <p className="mb-8">
                This collection includes documentation, reference materials, security tools, technical blogs, vulnerability databases, etc. I'll continue to update from time to time as I discover new
                resources.
            </p>
            <ResourceList />
        </section>
    )
}