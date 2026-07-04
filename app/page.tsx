import Link from "next/link";

const benefits = [
  {
    title: "Gagnez du temps",
    text: "Fini les heures passées chaque semaine à compiler des fichiers Excel. Vos indicateurs se mettent à jour tout seuls.",
  },
  {
    title: "Décidez plus vite",
    text: "Un rapport clair, généré automatiquement, vaut mieux qu'un tableau à interpréter. Vous voyez ce qui compte, immédiatement.",
  },
  {
    title: "Zéro compétence technique requise",
    text: "Je conçois, je développe, je forme votre équipe à l'utilisation. Vous n'avez rien à coder ni à maintenir.",
  },
];

const services = [
  {
    title: "Dashboard automatisé",
    text: "Connecté à vos outils existants (comptabilité, CRM, ventes), il se met à jour seul et centralise vos indicateurs clés.",
  },
  {
    title: "Rapport intelligent",
    text: "Une synthèse périodique générée automatiquement — chiffres, graphiques et résumé en langage clair — envoyée directement par email.",
  },
  {
    title: "Assistant data sur mesure",
    text: "Posez une question sur vos chiffres en langage naturel, obtenez une réponse immédiate, sans ouvrir un seul tableur.",
  },
];

const steps = [
  { title: "Échange initial", text: "On discute de vos besoins et de vos données disponibles" },
  { title: "Diagnostic", text: "J'identifie la solution la plus utile pour votre activité" },
  { title: "Développement", text: "Je construis l'outil sur mesure" },
  { title: "Livraison et formation", text: "Vous êtes autonome dès le premier jour" },
  { title: "Suivi", text: "Ajustements et évolutions selon vos retours" },
];

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
          Vos données dorment dans des tableurs. Je les transforme en dashboards et
          rapports automatisés, pilotés par l&apos;IA.
        </h1>
        <p className="mt-6 text-lg text-zinc-600">
          Sans que vous ayez besoin de recruter une équipe data.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
          >
            Prendre rendez-vous
          </Link>
          <Link
            href="/realisations"
            className="rounded-full border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50"
          >
            Voir mes réalisations
          </Link>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.title}>
              <h3 className="text-lg font-semibold text-zinc-900">{benefit.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 text-sm text-zinc-400">
          Aperçu d&apos;un dashboard type
        </div>
      </section>

      <section className="border-t border-zinc-200">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-sm font-medium uppercase tracking-wide text-zinc-500">
            Ils me font confiance
          </h2>
          <div className="mt-6 flex items-center justify-center gap-8 text-sm text-zinc-400">
            À compléter au fil des premières missions
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-50">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-zinc-900">
            Ce que je peux faire pour vous
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="rounded-2xl bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-zinc-900">{service.title}</h3>
                <p className="mt-2 text-sm text-zinc-600">{service.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/offre" className="text-sm font-medium text-zinc-900 underline underline-offset-4">
              Découvrir toutes les offres →
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-zinc-900">
          Comment ça se passe
        </h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-5">
          {steps.map((step, index) => (
            <li key={step.title}>
              <span className="text-sm font-semibold text-zinc-400">0{index + 1}</span>
              <h3 className="mt-2 text-sm font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-1 text-sm text-zinc-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-zinc-200 bg-zinc-900">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Prêt à arrêter de perdre du temps sur vos rapports ?
          </h2>
          <p className="mt-4 text-zinc-300">
            Discutons de votre besoin en 20 minutes, sans engagement.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </>
  );
}
