const cases = [
  {
    title: "Démonstrateur — Suivi commercial automatisé",
    problem: "Les chiffres de vente étaient consolidés manuellement chaque semaine dans un tableur.",
    solution: "Mise en place d'un dashboard connecté directement à l'outil de vente, actualisé en continu.",
    result: "Démonstration réalisée sur données fictives — projet à venir.",
  },
];

export default function Realisations() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-6 py-20">
        <span className="inline-block rounded-full bg-emerald-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-700">
          Réalisations
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">
          Des résultats concrets, pas des slides
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-600">
          Les projets ci-dessous illustrent le type de résultat que je peux apporter. Les
          premiers cas clients viendront enrichir cette page au fil des missions.
        </p>

        <div className="mt-12 space-y-8">
          {cases.map((item) => (
            <div
              key={item.title}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100 transition-shadow hover:shadow-lg"
            >
              <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-emerald-500" />
              <div className="p-6">
                <h2 className="text-lg font-semibold text-zinc-900">{item.title}</h2>
                <dl className="mt-4 grid gap-4 text-sm text-zinc-600 sm:grid-cols-3">
                  <div className="rounded-xl bg-sky-50 p-4">
                    <dt className="font-semibold text-sky-700">Problème</dt>
                    <dd className="mt-1">{item.problem}</dd>
                  </div>
                  <div className="rounded-xl bg-indigo-50 p-4">
                    <dt className="font-semibold text-indigo-700">Solution</dt>
                    <dd className="mt-1">{item.solution}</dd>
                  </div>
                  <div className="rounded-xl bg-emerald-50 p-4">
                    <dt className="font-semibold text-emerald-700">Résultat</dt>
                    <dd className="mt-1">{item.result}</dd>
                  </div>
                </dl>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
