import Link from 'next/link'
import { posts } from '../../data/posts'

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold text-center mb-10">
        Artikel Blog
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">
        {posts.map(post => (
          <article
            key={post.id}
            className="
              bg-white dark:bg-slate-800
              p-6 rounded-xl
              shadow-sm hover:shadow-lg
              transition-all duration-300
              hover:-translate-y-1 hover:scale-[1.01]
            "
          >
            <h2 className="text-xl font-medium mb-1">
              {post.title}
            </h2>

            <p className="text-xs text-slate-500 mb-3">
              {post.author} • {post.date}
            </p>

            <p className="text-slate-700 dark:text-slate-300 mb-4">
              {post.content}
            </p>

            <Link
              href={`/blog/${post.slug}`}
              className="text-indigo-600 dark:text-indigo-400 text-sm hover:underline"
            >
              Baca selengkapnya →
            </Link>
          </article>
        ))}
      </div>
    </div>
  )
}
