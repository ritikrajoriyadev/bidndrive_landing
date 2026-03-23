import Link from "next/link";

const team = [
  { name: "Vikram Anand", role: "CEO & Co-founder", emoji: "👨‍💼" },
  { name: "Sneha Rao", role: "CTO & Co-founder", emoji: "👩‍💻" },
  { name: "Karan Malhotra", role: "Head of Operations", emoji: "👨‍🔧" },
  { name: "Divya Nair", role: "Head of Product", emoji: "👩‍🎨" },
];

const values = [
  { icon: "🔍", title: "Radical Transparency", desc: "Every listing includes a full inspection report. No fluff, no hidden damage." },
  { icon: "⚡", title: "Speed First", desc: "Auctions close fast. Payments clear in 24 hours. Delivery arranged in days." },
  { icon: "🤝", title: "Buyer & Seller Parity", desc: "Fair fees for both sides. We succeed when both parties succeed." },
  { icon: "🔒", title: "Secure by Default", desc: "Escrow payments, verified identities, and dispute resolution built in." },
];

export default function AboutPage() {
  return (
    <main className="bg-[#09090b] min-h-screen">
      {/* Hero */}
      <div className="relative border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.07)_0%,transparent_65%)] pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-3">Our Story</p>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight mb-5">
              We're reinventing how India buys & sells cars.
            </h1>
            <p className="text-white/45 text-sm leading-relaxed">
              BidNDrive was founded in 2021 by a team of car enthusiasts frustrated by opaque dealer pricing and predatory auction houses. We built the platform we always wanted — fast, transparent, and fair for everyone.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: "2021", l: "Founded" },
              { v: "98K+", l: "Registered Users" },
              { v: "$2.1B+", l: "In Transactions" },
              { v: "47", l: "Cities Covered" },
            ].map((s) => (
              <div key={s.l} className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 flex flex-col gap-1">
                <span className="text-3xl font-extrabold tracking-tight text-white">{s.v}</span>
                <span className="text-xs text-white/35 uppercase tracking-widest">{s.l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">What We Stand For</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Our Values</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-orange-500/20 transition-all duration-300 flex flex-col gap-3">
              <span className="text-3xl">{v.icon}</span>
              <h3 className="font-bold text-white">{v.title}</h3>
              <p className="text-sm text-white/40 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="border-t border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">The People</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">Meet the Team</h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {team.map((t) => (
              <div key={t.name} className="p-6 rounded-2xl bg-white/[0.03] border border-white/8 text-center flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-600/10 border border-white/10 flex items-center justify-center text-3xl">
                  {t.emoji}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-white/35 mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-6xl px-6 py-20 text-center flex flex-col items-center gap-5">
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Join the BidNDrive community.</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/register" className="px-7 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200">
            Get Started Free
          </Link>
          <Link href="/contact" className="px-7 py-3 text-sm font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-all duration-200">
            Contact the Team
          </Link>
        </div>
      </div>
    </main>
  );
}