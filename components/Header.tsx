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
    <header className="border-b border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/">
          <Image src="/logo.svg" alt="Boussole" width={130} height={26} priority />
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-zinc-600 sm:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition-colors hover:text-zinc-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-full bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </header>
  );
}
