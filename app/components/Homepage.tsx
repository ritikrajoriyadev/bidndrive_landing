import Link from "next/link";
import HeroSection from "./HeroSection";

const featuredCars = [
  { id: 1, name: "2022 BMW M4 Competition", miles: "11,400", price: "$64,200", bids: 21, time: "04:22:10", tag: "Reserve Met", emoji: "🚘" },
  { id: 2, name: "2021 Tesla Model S Plaid", miles: "9,800", price: "$72,000", bids: 47, time: "01:08:55", tag: "No Reserve", emoji: "⚡" },
  { id: 3, name: "2020 Ford GT Heritage", miles: "320", price: "$540,000", bids: 8, time: "11:45:00", tag: "No Reserve", emoji: "🏎️" },
];

const howItWorks = [
  { step: "01", title: "Create an Account", desc: "Sign up free in under 2 minutes. Verify your identity to unlock bidding." },
  { step: "02", title: "Browse Live Auctions", desc: "Explore hundreds of inspected, verified vehicles across all categories." },
  { step: "03", title: "Place Your Bid", desc: "Bid in real-time with transparent pricing. No hidden fees, ever." },
  { step: "04", title: "Drive It Home", desc: "Win the auction, complete payment, and arrange delivery or pickup." },
];

const testimonials = [
  { name: "Arjun Mehta", role: "First-time buyer", quote: "Found a pristine M3 for $8K under market. The whole process took 3 days.", stars: 5 },
  { name: "Priya Sharma", role: "Car Enthusiast", quote: "Sold my GT3 in 48 hours. Zero drama, zero dealer cuts. Unreal experience.", stars: 5 },
  { name: "Rahul Verma", role: "Fleet Manager", quote: "We buy 4–6 cars a month on BidNDrive now. Saves us 15% vs traditional auctions.", stars: 5 },
];

export default function HomePage() {
  return (
    <main className="bg-[#09090b]">
      <HeroSection />

      {/* ── Featured Auctions ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Ending Soon</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">Featured Auctions</h2>
          </div>
          <Link href="/projects" className="text-sm text-white/50 hover:text-white transition-colors hidden md:block">
            View all →
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {featuredCars.map((car) => (
            <div key={car.id} className="group rounded-2xl bg-white/[0.03] border border-white/8 hover:border-orange-500/30 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.08)]">
              <div className="relative h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <span className="text-6xl">{car.emoji}</span>
                <div className="absolute top-3 right-3 text-xs font-mono text-white/70 bg-black/50 px-2 py-1 rounded-full backdrop-blur-sm">{car.time}</div>
                <div className="absolute top-3 left-3 text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded-full">{car.tag}</div>
              </div>
              <div className="p-5 flex flex-col gap-3">
                <div>
                  <h3 className="font-bold text-white">{car.name}</h3>
                  <p className="text-xs text-white/35 mt-0.5">{car.miles} miles</p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wider">Current Bid</p>
                    <p className="text-xl font-extrabold text-white">{car.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/30 uppercase tracking-wider">Bids</p>
                    <p className="text-xl font-extrabold text-orange-400">{car.bids}</p>
                  </div>
                </div>
                <Link href="/projects" className="block text-center py-2.5 text-xs font-bold uppercase tracking-widest text-white border border-white/10 hover:bg-white/5 rounded-xl transition-all duration-200 group-hover:border-orange-500/30">
                  Bid Now →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="border-t border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Simple Process</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">How BidNDrive Works</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {howItWorks.map((item, i) => (
              <div key={i} className="relative flex flex-col gap-4">
                {i < 3 && (
                  <div className="hidden md:block absolute top-5 left-[calc(100%+0px)] w-full h-px bg-gradient-to-r from-orange-500/30 to-transparent" />
                )}
                <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-orange-400 to-red-500 bg-clip-text text-transparent leading-none">
                  {item.step}
                </span>
                <h3 className="font-bold text-white">{item.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Real Stories</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white">Trusted by Thousands</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/8">
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-orange-400 text-sm">★</span>
                ))}
              </div>
              <p className="text-sm text-white/60 leading-relaxed">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-1 border-t border-white/5">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500/30 to-red-600/20 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
                  {t.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-white/35">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="border-t border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-24 text-center flex flex-col items-center gap-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">Get Started Today</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-white max-w-lg leading-tight">
            Your next car is one bid away.
          </h2>
          <p className="text-white/40 text-sm max-w-sm">
            Join 98,000+ registered bidders and find your dream car at the right price.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            <Link href="/register" className="px-7 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200">
              Create Free Account
            </Link>
            <Link href="/projects" className="px-7 py-3 text-sm font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-all duration-200">
              View Live Auctions
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}