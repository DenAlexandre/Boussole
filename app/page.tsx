import Link from "next/link";
import DashboardPreview from "@/components/DashboardPreview";

const benefits = [
  {
    icon: "⏱️",
    color: "from-indigo-500 to-violet-500",
    title: "Gagnez du temps",
    text: "Fini les heures passées chaque semaine à compiler des fichiers Excel. Vos indicateurs se mettent à jour tout seuls.",
  },
  {
    icon: "🚀",
    color: "from-sky-500 to-cyan-500",
    title: "Décidez plus vite",
    text: "Un rapport clair, généré automatiquement, vaut mieux qu'un tableau à interpréter. Vous voyez ce qui compte, immédiatement.",
  },
  {
    icon: "🎯",
    color: "from-amber-500 to-orange-500",
    title: "Zéro compétence technique requise",
    text: "Je conçois, je développe, je forme votre équipe à l'utilisation. Vous n'avez rien à coder ni à maintenir.",
  },
];

const services = [
  {
    icon: "📊",
    color: "from-sky-500 to-blue-500",
    title: "Dashboard automatisé",
    text: "Connecté à vos outils existants (comptabilité, CRM, ventes), il se met à jour seul et centralise vos indicateurs clés.",
  },
  {
    icon: "📈",
    color: "from-amber-500 to-orange-500",
    title: "Rapport intelligent",
    text: "Une synthèse périodique générée automatiquement — chiffres, graphiques et résumé en langage clair — envoyée directement par email.",
  },
  {
    icon: "💬",
    color: "from-emerald-500 to-teal-500",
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
      <section className="relative overflow-hidden">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-300/40 blur-3xl" />
        <div className="absolute -top-10 right-0 h-72 w-72 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="absolute top-40 left-1/3 h-56 w-56 rounded-full bg-emerald-200/30 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-indigo-700">
            Data &amp; IA pour PME
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
            Vos données dorment dans des tableurs.{" "}
            <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-amber-500 bg-clip-text text-transparent">
              Je les transforme en dashboards et rapports automatisés
            </span>
            , pilotés par l&apos;IA.
          </h1>
          <p className="mt-6 text-lg text-zinc-600">
            Sans que vous ayez besoin de recruter une équipe data.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-medium text-white shadow-md shadow-indigo-200 transition-transform hover:scale-105"
            >
              Prendre rendez-vous
            </Link>
            <Link
              href="/realisations"
              className="rounded-full border-2 border-indigo-200 bg-white px-6 py-3 text-sm font-medium text-indigo-700 transition-colors hover:border-indigo-400 hover:bg-indigo-50"
            >
              Voir mes réalisations
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-indigo-100 bg-gradient-to-b from-indigo-50/60 to-white">
        <div className="mx-auto grid max-w-5xl gap-10 px-6 py-16 sm:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 transition-shadow hover:shadow-lg"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${benefit.color} text-2xl shadow-sm`}
              >
                {benefit.icon}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-zinc-900">{benefit.title}</h3>
              <p className="mt-2 text-sm text-zinc-600">{benefit.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16">
        <p className="mb-4 text-center text-sm font-medium uppercase tracking-wide text-zinc-500">
          Aperçu d&apos;un dashboard type
        </p>
        <DashboardPreview />
      </section>

      <section className="border-t border-indigo-100">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-sm font-medium uppercase tracking-wide text-zinc-500">
            Ils me font confiance
          </h2>
          <div className="mt-6 flex items-center justify-center gap-8 text-sm text-zinc-400">
            À compléter au fil des premières missions
          </div>
        </div>
      </section>

      <section className="border-t border-indigo-100 bg-gradient-to-b from-white to-indigo-50/60">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-zinc-900">
            Ce que je peux faire pour vous
          </h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100 transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`h-1.5 w-full bg-gradient-to-r ${service.color}`} />
                <div className="p-6">
                  <div className="text-3xl">{service.icon}</div>
                  <h3 className="mt-3 text-lg font-semibold text-zinc-900">{service.title}</h3>
                  <p className="mt-2 text-sm text-zinc-600">{service.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/offre"
              className="text-sm font-semibold text-indigo-700 underline underline-offset-4 hover:text-indigo-900"
            >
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
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-semibold text-white">
                {index + 1}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-1 text-sm text-zinc-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="relative overflow-hidden border-t border-indigo-100 bg-gradient-to-br from-indigo-700 via-violet-700 to-indigo-900">
        <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-amber-400/20 blur-3xl" />
        <div className="relative mx-auto max-w-3xl px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-white">
            Prêt à arrêter de perdre du temps sur vos rapports ?
          </h2>
          <p className="mt-4 text-indigo-100">
            Discutons de votre besoin en 20 minutes, sans engagement.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-white px-6 py-3 text-sm font-medium text-indigo-700 shadow-lg transition-transform hover:scale-105"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </>
  );
}
