import Link from "next/link";

const steps = [
  {
    step: "01",
    title: "Create Your Free Account",
    desc: "Sign up in under 2 minutes. Provide basic details and verify your identity with a government-issued ID to unlock bidding privileges.",
    icon: "👤",
  },
  {
    step: "02",
    title: "Browse Verified Listings",
    desc: "Every vehicle on BidNDrive is independently inspected. View full condition reports, 360° photos, and service history before bidding.",
    icon: "🔍",
  },
  {
    step: "03",
    title: "Place Your Bid",
    desc: "Set your max bid and let our smart bidding system do the work, or jump in manually during live auction windows. Transparent, real-time pricing always.",
    icon: "🏷️",
  },
  {
    step: "04",
    title: "Win & Complete Payment",
    desc: "Won? Congratulations. Complete secure payment within 48 hours through our escrow system. Funds are only released once you confirm delivery.",
    icon: "✅",
  },
  {
    step: "05",
    title: "Delivery or Pickup",
    desc: "Arrange transport through our logistics partners or pick up directly. Nationwide delivery available within 5–7 business days.",
    icon: "🚚",
  },
];

const faqs = [
  { q: "Is there a buyer's fee?", a: "BidNDrive charges a flat 4.5% buyer's fee on all winning bids, with no hidden charges. Sellers pay a flat listing fee of $99 per vehicle." },
  { q: "How are vehicles inspected?", a: "Every car undergoes a 150-point inspection by our certified partner mechanics. Full reports are available before you bid." },
  { q: "What if the car isn't as described?", a: "We have a 48-hour post-delivery dispute window. If the car materially differs from the listing, we'll mediate and ensure a fair resolution." },
  { q: "Can I finance a purchase?", a: "Yes — BidNDrive partners with several lenders offering pre-approval within minutes. Apply in your account dashboard before bidding." },
  { q: "How do I sell my car?", a: "Submit your car via the Sell page. After a quick review and inspection, we'll list it within 48 hours. Average time to sale: 6 days." },
];

export default function HowItWorksPage() {
  return (
    <main className="bg-[#09090b] min-h-screen">
      {/* Hero */}
      <div className="relative border-b border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.08)_0%,transparent_60%)] pointer-events-none" />
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-3">Simple & Transparent</p>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            How BidNDrive Works
          </h1>
          <p className="text-white/40 text-base max-w-lg mx-auto leading-relaxed">
            From browsing to driving — a fast, transparent, five-step process designed around buyers and sellers who value their time.
          </p>
        </div>
      </div>

      {/* Steps */}
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="flex flex-col gap-5">
          {steps.map((s, i) => (
            <div key={i} className="flex gap-6 p-7 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-orange-500/20 transition-all duration-300 group">
              <div className="shrink-0 flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-2xl">
                  {s.icon}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-px flex-1 min-h-[2rem] bg-gradient-to-b from-orange-500/30 to-transparent" />
                )}
              </div>
              <div className="flex flex-col gap-2 pt-1">
                <span className="text-xs font-bold text-orange-400/70 uppercase tracking-widest">{s.step}</span>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="text-sm text-white/45 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="border-t border-white/5 bg-white/[0.015]">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Got Questions?</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">Frequently Asked</h2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((f, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/[0.03] border border-white/8">
                <h4 className="font-bold text-white mb-2">{f.q}</h4>
                <p className="text-sm text-white/45 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="mx-auto max-w-6xl px-6 py-20 text-center flex flex-col items-center gap-5">
        <h2 className="text-3xl font-extrabold tracking-tight text-white">Ready to start bidding?</h2>
        <Link href="/register" className="px-7 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200">
          Create Free Account →
        </Link>
      </div>
    </main>
  );
}