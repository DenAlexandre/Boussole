import Link from "next/link";

const offers = [
  {
    title: "Dashboard automatisé",
    audience: "Pour les dirigeants qui veulent un pilotage en temps réel sans ressaisie manuelle.",
    delivrable: "Connexion à vos outils existants (comptabilité, CRM, ventes), mise à jour automatique, accès web sécurisé.",
    price: "À partir de 1 500 €",
  },
  {
    title: "Rapport intelligent",
    audience: "Pour les équipes qui veulent un suivi régulier sans avoir à produire le rapport elles-mêmes.",
    delivrable: "Synthèse périodique générée automatiquement (texte + graphiques), envoyée par email selon la fréquence souhaitée.",
    price: "À partir de 900 €",
  },
  {
    title: "Assistant data sur mesure",
    audience: "Pour les entreprises qui veulent interroger leurs données sans compétence technique.",
    delivrable: "Interface de questions en langage naturel connectée à vos données, avec formation à l'utilisation.",
    price: "Sur devis",
  },
];

export default function Offre() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-semibold tracking-tight text-zinc-900">Mon offre</h1>
      <p className="mt-4 max-w-2xl text-zinc-600">
        Trois formats pensés pour des besoins différents. Chaque mission démarre par un
        échange pour identifier la solution la plus utile à votre activité.
      </p>

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {offers.map((offer) => (
          <div key={offer.title} className="flex flex-col rounded-2xl border border-zinc-200 p-6">
            <h2 className="text-lg font-semibold text-zinc-900">{offer.title}</h2>
            <p className="mt-2 text-sm text-zinc-600">{offer.audience}</p>
            <p className="mt-4 text-sm text-zinc-600">{offer.delivrable}</p>
            <p className="mt-auto pt-6 text-sm font-semibold text-zinc-900">{offer.price}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <Link
          href="/contact"
          className="inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Discuter de mon besoin
        </Link>
      </div>
    </section>
  );
}
