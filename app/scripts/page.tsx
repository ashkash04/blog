import { ScriptPosts } from 'app/components/posts';

export const metadata = {
    title: 'Scripts',
    description: 'Scripts for CVE Exploits'
}

export default function Page() {
    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Scripts for CVE Exploits</h1>
            <ScriptPosts />
        </section>
    )
}