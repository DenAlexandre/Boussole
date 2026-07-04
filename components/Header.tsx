import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/", label: "Accueil" },
  { href: "/offre", label: "Offre" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/a-propos", label: "À propos" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-indigo-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="transition-transform hover:scale-105">
          <Image src="/logo.svg" alt="Boussole" width={130} height={26} priority />
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-zinc-600 sm:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative transition-colors hover:text-indigo-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-2 text-sm font-medium text-white shadow-sm shadow-indigo-200 transition-transform hover:scale-105 hover:shadow-md hover:shadow-indigo-300"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </header>
  );
}
