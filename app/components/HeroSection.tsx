import Link from "next/link";

export default function HeroSection() {
  const stats = [
    { value: "12,400+", label: "Cars Sold" },
    { value: "$2.1B", label: "Total Bids" },
    { value: "98K+", label: "Registered Bidders" },
    { value: "4.9★", label: "Avg. Rating" },
  ];

  return (
    <section className="relative w-full min-h-[92vh] bg-[#09090b] overflow-hidden flex items-center">

      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Radial orange glow top-right */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
      {/* Subtle red glow bottom-left */}
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-red-600/8 blur-[100px] pointer-events-none" />

      <div className="relative mx-auto max-w-6xl px-6 py-24 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* LEFT: Text content */}
          <div className="flex flex-col gap-7">
            {/* Badge */}
            <div className="flex items-center gap-2 w-fit">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                Live Auctions Now
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
              Bid Smart.
              <br />
              <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
                Drive Home.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-base text-white/50 leading-relaxed max-w-md">
              BidNDrive is the transparent, fast-moving car auction platform where serious buyers meet verified sellers. No dealer fees. No surprises.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="/projects"
                className="px-6 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200"
              >
                Browse Auctions →
              </Link>
              <Link
                href="/how-it-works"
                className="px-6 py-3 text-sm font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-all duration-200"
              >
                How It Works
              </Link>
            </div>

            {/* Trust row */}
            <div className="flex items-center gap-3 pt-2">
              <div className="flex -space-x-2">
                {["🧑", "👩", "👨", "🧑‍🦱"].map((e, i) => (
                  <span
                    key={i}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-sm"
                  >
                    {e}
                  </span>
                ))}
              </div>
              <p className="text-xs text-white/40">
                <span className="text-white/70 font-medium">4,200+ bidders</span> joined this week
              </p>
            </div>
          </div>

          {/* RIGHT: Featured auction card */}
          <div className="relative">
            {/* Glow behind card */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-600/10 blur-2xl scale-95 opacity-60" />

            <div className="relative rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden backdrop-blur-sm">
              {/* Car image placeholder */}
              <div className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 h-52 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12)_0%,transparent_70%)]" />
                <span className="text-8xl select-none">🚗</span>
                {/* Live badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-red-500/90 rounded-full text-xs font-bold text-white uppercase tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Live
                </div>
                {/* Time left */}
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 rounded-full text-xs font-mono text-white/80 backdrop-blur-sm">
                  02:14:33
                </div>
              </div>

              {/* Card body */}
              <div className="p-5 flex flex-col gap-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-white text-lg leading-tight">2023 Porsche 911 GT3</h3>
                    <p className="text-sm text-white/40 mt-0.5">8,200 miles · Manual · RWD</p>
                  </div>
                  <span className="shrink-0 px-2 py-1 bg-orange-500/15 text-orange-400 text-xs font-semibold rounded-md border border-orange-500/20">
                    No Reserve
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/35 uppercase tracking-widest mb-1">Current Bid</p>
                    <p className="text-2xl font-extrabold tracking-tight text-white">
                      $187,500
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/35 uppercase tracking-widest mb-1">Bids</p>
                    <p className="text-2xl font-extrabold tracking-tight text-orange-400">34</p>
                  </div>
                </div>

                <Link
                  href="/projects"
                  className="block text-center py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl hover:opacity-90 transition-opacity"
                >
                  Place a Bid
                </Link>
              </div>
            </div>

            {/* Floating mini card */}
            <div className="absolute -bottom-5 -left-5 hidden lg:flex items-center gap-3 px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl backdrop-blur-sm">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-xs font-semibold text-white">Top Seller this week</p>
                <p className="text-xs text-white/40">AutoElite Motors · 12 cars</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#09090b] px-6 py-5 flex flex-col gap-1">
              <span className="text-2xl font-extrabold tracking-tight text-white">{s.value}</span>
              <span className="text-xs text-white/35 uppercase tracking-widest">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}