import Link from "next/link";

const offers = [
  {
    icon: "📊",
    color: "from-sky-500 to-blue-500",
    badge: "bg-sky-100 text-sky-700",
    title: "Dashboard automatisé",
    audience: "Pour les dirigeants qui veulent un pilotage en temps réel sans ressaisie manuelle.",
    delivrable: "Connexion à vos outils existants (comptabilité, CRM, ventes), mise à jour automatique, accès web sécurisé.",
    price: "À partir de 1 500 €",
  },
  {
    icon: "📈",
    color: "from-amber-500 to-orange-500",
    badge: "bg-amber-100 text-amber-700",
    title: "Rapport intelligent",
    audience: "Pour les équipes qui veulent un suivi régulier sans avoir à produire le rapport elles-mêmes.",
    delivrable: "Synthèse périodique générée automatiquement (texte + graphiques), envoyée par email selon la fréquence souhaitée.",
    price: "À partir de 900 €",
  },
  {
    icon: "💬",
    color: "from-emerald-500 to-teal-500",
    badge: "bg-emerald-100 text-emerald-700",
    title: "Assistant data sur mesure",
    audience: "Pour les entreprises qui veulent interroger leurs données sans compétence technique.",
    delivrable: "Interface de questions en langage naturel connectée à vos données, avec formation à l'utilisation.",
    price: "Sur devis",
  },
];

export default function Offre() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-amber-200/30 blur-3xl" />
      <div className="absolute top-40 -left-24 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-6 py-20">
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
          Mon offre
        </span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900">
          Trois formats, un objectif : des décisions plus rapides
        </h1>
        <p className="mt-4 max-w-2xl text-zinc-600">
          Trois formats pensés pour des besoins différents. Chaque mission démarre par un
          échange pour identifier la solution la plus utile à votre activité.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {offers.map((offer) => (
            <div
              key={offer.title}
              className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100 transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`h-1.5 w-full bg-gradient-to-r ${offer.color}`} />
              <div className="flex flex-1 flex-col p-6">
                <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg text-xl ${offer.badge}`}>
                  {offer.icon}
                </span>
                <h2 className="mt-4 text-lg font-semibold text-zinc-900">{offer.title}</h2>
                <p className="mt-2 text-sm text-zinc-600">{offer.audience}</p>
                <p className="mt-4 text-sm text-zinc-600">{offer.delivrable}</p>
                <p className="mt-auto pt-6 text-sm font-semibold text-indigo-700">{offer.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-block rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-md shadow-indigo-200 transition-transform hover:scale-105"
          >
            Discuter de mon besoin
          </Link>
        </div>
      </div>
    </section>
  );
}
