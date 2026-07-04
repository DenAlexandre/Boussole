export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-5xl px-6 py-8 text-sm text-zinc-500">
        © {new Date().getFullYear()} Boussole — Développement sur mesure data &amp; IA
      </div>
    </footer>
  );
}
