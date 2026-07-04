export default function APropos() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl" />
      <div className="relative mx-auto max-w-3xl px-6 py-20">
        <span className="inline-block rounded-full bg-violet-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-violet-700">
          À propos
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">
          De la donnée brute à la décision claire
        </h1>
        <div className="mt-8 space-y-4 text-zinc-600">
          <p>
            Développeur spécialisé en data et intelligence artificielle appliquée, j&apos;aide
            les PME à transformer leurs données éparpillées en outils de pilotage simples et
            automatisés.
          </p>
          <p>
            Mon approche : partir d&apos;un besoin métier concret, construire un outil sur
            mesure plutôt qu&apos;imposer une solution générique, et former les équipes pour
            qu&apos;elles soient autonomes dès la livraison.
          </p>
          <p>
            Ce qui me distingue : la capacité à vulgariser des sujets data/IA pour des équipes
            non techniques, sans jargon inutile.
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 p-6 text-white shadow-md">
          <p className="text-lg font-medium">
            « Un bon outil de pilotage, c&apos;est celui que votre équipe utilise vraiment. »
          </p>
        </div>
      </div>
    </section>
  );
}
