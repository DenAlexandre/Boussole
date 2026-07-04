import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/offre", label: "Offre" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-950 text-indigo-100">
      <div className="absolute -bottom-16 -right-16 h-56 w-56 rounded-full bg-amber-500/20 blur-3xl" />
      <div className="absolute -top-16 -left-16 h-56 w-56 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Boussole</p>
          <p className="mt-1 text-sm text-indigo-200">
            Dashboards &amp; rapports automatisés, pilotés par l&apos;IA.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-indigo-200">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-amber-300">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="relative border-t border-white/10 px-6 py-4 text-center text-xs text-indigo-300">
        © {new Date().getFullYear()} Boussole — Développement sur mesure data &amp; IA
      </div>
    </footer>
  );
}
