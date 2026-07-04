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
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Réalisations</h1>
      <p className="mt-4 max-w-2xl text-zinc-600">
        Les projets ci-dessous illustrent le type de résultat que je peux apporter. Les
        premiers cas clients viendront enrichir cette page au fil des missions.
      </p>

      <div className="mt-12 space-y-8">
        {cases.map((item) => (
          <div key={item.title} className="rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-semibold text-zinc-900">{item.title}</h2>
            <dl className="mt-4 space-y-3 text-sm text-zinc-600">
              <div>
                <dt className="font-medium text-zinc-900">Problème</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt className="font-medium text-zinc-900">Solution</dt>
                <dd>{item.solution}</dd>
              </div>
              <div>
                <dt className="font-medium text-zinc-900">Résultat</dt>
                <dd>{item.result}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
    </section>
  );
}
