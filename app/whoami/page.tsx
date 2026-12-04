export const metadata = {
    title: 'About Me',
    description: 'whoami',
}

export default function Page() {
    return (
        <section>
            <h1 className="font-semibold text-2xl mb-8 tracking-tighter">About Me</h1>
            <p className="mb-4">
                Hey! I'm Ashwin Kashyap, an honours CS graduate @ Western University in Canada. My interests include cybersecurity, distributed systems, networking, AI security, and
                privacy-preserving machine learning. I plan on posting on multiple topics, whether about tools I'm using, research directions, vulnerabilities, and other related topics.
            </p>
        </section>
    )
}