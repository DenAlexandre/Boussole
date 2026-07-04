const kpis = [
  { label: "Chiffre d'affaires", value: "48 200 €", delta: "+12%", up: true, icon: "💶" },
  { label: "Commandes", value: "312", delta: "+8%", up: true, icon: "📦" },
  { label: "Taux de conversion", value: "3,4%", delta: "-0,3 pt", up: false, icon: "🎯" },
  { label: "Panier moyen", value: "154 €", delta: "+4%", up: true, icon: "🛒" },
];

const chart = [
  { day: "Lun", value: 42 },
  { day: "Mar", value: 58 },
  { day: "Mer", value: 51 },
  { day: "Jeu", value: 67 },
  { day: "Ven", value: 74 },
  { day: "Sam", value: 88 },
  { day: "Dim", value: 63 },
];

const products = [
  { name: "Offre Dashboard", share: 46, color: "bg-sky-500" },
  { name: "Rapport intelligent", share: 33, color: "bg-amber-500" },
  { name: "Assistant data", share: 21, color: "bg-emerald-500" },
];

const orders = [
  { client: "Atelier Nova", amount: "1 240 €", status: "Payé", color: "bg-emerald-100 text-emerald-700" },
  { client: "Menuiserie Roc", amount: "890 €", status: "En attente", color: "bg-amber-100 text-amber-700" },
  { client: "Groupe Ferra", amount: "2 310 €", status: "Payé", color: "bg-emerald-100 text-emerald-700" },
  { client: "Distri Sud", amount: "410 €", status: "Remboursé", color: "bg-rose-100 text-rose-700" },
];

function buildSmoothPath(points: { x: number; y: number }[]) {
  if (points.length < 2) return "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i];
    const p1 = points[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

export default function DashboardPreview() {
  const max = Math.max(...chart.map((d) => d.value));
  const points = chart.map((d, i) => ({
    x: ((i + 0.5) / chart.length) * 100,
    y: 100 - (d.value / max) * 100,
  }));
  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} 100 L ${points[0].x} 100 Z`;

  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-zinc-200">
      <div className="flex items-center gap-2 border-b border-zinc-100 bg-zinc-50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs font-medium text-zinc-500">
          Dashboard commercial — Juillet 2026
        </span>
        <span className="ml-auto hidden items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Mis à jour il y a 2 min
        </span>
      </div>

      <div className="grid gap-4 p-4 sm:p-6 md:grid-cols-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
            <div className="flex items-center justify-between">
              <span className="text-lg">{kpi.icon}</span>
              <span
                className={`text-xs font-semibold ${
                  kpi.up ? "text-emerald-600" : "text-rose-500"
                }`}
              >
                {kpi.up ? "▲" : "▼"} {kpi.delta}
              </span>
            </div>
            <p className="mt-3 text-xl font-semibold text-zinc-900">{kpi.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{kpi.label}</p>
          </div>
        ))}

        <div className="rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-100 md:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm font-semibold text-zinc-900">Chiffre d&apos;affaires — 7 derniers jours</p>
            <div className="flex items-center gap-3 text-[11px] text-zinc-500">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-sm bg-indigo-300" /> CA quotidien
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-0.5 w-3 rounded-full bg-gradient-to-r from-indigo-600 to-amber-500" /> Tendance
              </span>
            </div>
          </div>

          <div className="relative mt-6 h-40">
            <svg
              className="absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="revenueArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="revenueLine" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#4f46e5" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <path d={areaPath} fill="url(#revenueArea)" stroke="none" />
              <path
                d={linePath}
                fill="none"
                stroke="url(#revenueLine)"
                strokeWidth={2}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>

            <div className="absolute inset-0 flex items-end gap-3">
              {chart.map((d) => (
                <div
                  key={d.day}
                  className="w-full flex-1 rounded-t-md bg-gradient-to-t from-indigo-300/70 to-indigo-100/70"
                  style={{ height: `${(d.value / max) * 100}%` }}
                />
              ))}
            </div>

            {points.map((p, i) => (
              <span
                key={chart[i].day}
                className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white ring-2 ring-indigo-600"
                style={{ left: `${p.x}%`, top: `${p.y}%` }}
              />
            ))}
          </div>

          <div className="mt-2 flex gap-3">
            {chart.map((d) => (
              <span key={d.day} className="flex-1 text-center text-[11px] text-zinc-400">
                {d.day}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-100">
          <p className="text-sm font-semibold text-zinc-900">Répartition des ventes</p>
          <div className="mt-4 space-y-4">
            {products.map((p) => (
              <div key={p.name}>
                <div className="flex justify-between text-xs text-zinc-600">
                  <span>{p.name}</span>
                  <span className="font-medium text-zinc-900">{p.share}%</span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-zinc-200">
                  <div className={`h-full rounded-full ${p.color}`} style={{ width: `${p.share}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-zinc-50 p-4 ring-1 ring-zinc-100 md:col-span-4">
          <p className="text-sm font-semibold text-zinc-900">Dernières commandes</p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead>
                <tr className="text-xs uppercase tracking-wide text-zinc-400">
                  <th className="pb-2 font-medium">Client</th>
                  <th className="pb-2 font-medium">Montant</th>
                  <th className="pb-2 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {orders.map((o) => (
                  <tr key={o.client}>
                    <td className="py-2.5 text-zinc-700">{o.client}</td>
                    <td className="py-2.5 font-medium text-zinc-900">{o.amount}</td>
                    <td className="py-2.5">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${o.color}`}>
                        {o.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
