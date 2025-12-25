export default function HomePage() {
  return (
    <section className="text-center max-w-3xl mx-auto">
      <h1 className="text-4xl font-semibold mb-4">
        Blog Praktikum Teknologi Web
      </h1>

      <p className="text-slate-600 leading-relaxed mb-10">
        Website ini dibuat menggunakan Next.js App Router
        sebagai bagian dari tugas praktikum. Fokus pada
        struktur routing, dynamic route.
      </p>

      <div className="flex justify-center gap-4">
        <a
          href="/blog"
          className="bg-indigo-600 text-white px-6 py-3 rounded-md text-sm hover:bg-indigo-700 transition"
        >
          Lihat Artikel
        </a>
        <a
          href="/about"
          className="border border-slate-300 px-6 py-3 rounded-md text-sm hover:bg-slate-200 transition"
        >
          Tentang
        </a>
      </div>
    </section>
  )
}
