import Link from 'next/link'
import { posts } from '../../../data/posts'

export default function BlogDetail({ params }) {
  const slug = Array.isArray(params.slug)
    ? params.slug[0]
    : params.slug

  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return <div className="p-6 text-red-600">Artikel tidak ditemukan</div>
  }

  return (
    <article className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>

      <p className="text-sm text-gray-500 mb-4">
        {post.author} — {post.date}
      </p>

      <p className="text-gray-800 leading-relaxed">
        {post.content}
      </p>

      <Link
        href="/blog"
        className="inline-block mt-6 text-blue-600 hover:underline"
      >
        ← Kembali ke Blog
      </Link>
    </article>
  )
}



