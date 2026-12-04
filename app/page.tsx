import { BlogPosts } from 'app/components/posts'

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        ashwinkashyap
      </h1>
      <p className="mb-4">
        welcome! this is my personal blog on cybersecurity, distributed systems, networking, AI security, adversarial machine learning, and other related topics.
      </p>
      <div className="my-8">
        <BlogPosts />
      </div>
    </section>
  )
}
