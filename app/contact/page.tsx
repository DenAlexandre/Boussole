export default function Contact() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="absolute top-40 right-0 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="relative mx-auto grid max-w-4xl gap-10 px-6 py-20 sm:grid-cols-5">
        <div className="sm:col-span-2">
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-amber-700">
            Contact
          </span>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">Discutons</h1>
          <p className="mt-4 text-zinc-600">
            Décrivez votre besoin en quelques mots, je reviens vers vous sous 48h.
          </p>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-indigo-50 p-4">
              <span className="text-xl">⏱️</span>
              <span className="text-indigo-900">Réponse sous 48h</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4">
              <span className="text-xl">🤝</span>
              <span className="text-emerald-900">Échange sans engagement</span>
            </div>
          </div>
        </div>

        <form
          className="space-y-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 sm:col-span-3"
          action="mailto:contact@example.com"
          method="post"
          encType="text/plain"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-zinc-900">
              Nom
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-medium text-zinc-900">
              Entreprise
            </label>
            <input
              id="company"
              name="company"
              type="text"
              className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-zinc-900">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-zinc-900">
              Votre besoin en une phrase
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-md shadow-indigo-200 transition-transform hover:scale-105"
          >
            Envoyer
          </button>
        </form>
      </div>
    </section>
  );
}
