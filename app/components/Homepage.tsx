// import Link from "next/link";
// import HeroSection from "./HeroSection";

// const featuredCars = [
//   { id: 1, name: "2022 BMW M4 Competition", miles: "11,400", price: "$64,200", bids: 21, time: "04:22:10", tag: "Reserve Met", emoji: "🚘" },
//   { id: 2, name: "2021 Tesla Model S Plaid", miles: "9,800", price: "$72,000", bids: 47, time: "01:08:55", tag: "No Reserve", emoji: "⚡" },
//   { id: 3, name: "2020 Ford GT Heritage", miles: "320", price: "$540,000", bids: 8, time: "11:45:00", tag: "No Reserve", emoji: "🏎️" },
// ];

// const howItWorks = [
//   { step: "01", title: "Create an Account", desc: "Sign up free in under 2 minutes. Verify your identity to unlock bidding." },
//   { step: "02", title: "Browse Live Auctions", desc: "Explore hundreds of inspected, verified vehicles across all categories." },
//   { step: "03", title: "Place Your Bid", desc: "Bid in real-time with transparent pricing. No hidden fees, ever." },
//   { step: "04", title: "Drive It Home", desc: "Win the auction, complete payment, and arrange delivery or pickup." },
// ];

// const testimonials = [
//   { name: "Arjun Mehta", role: "First-time buyer", quote: "Found a pristine M3 for $8K under market. The whole process took 3 days.", stars: 5 },
//   { name: "Priya Sharma", role: "Car Enthusiast", quote: "Sold my GT3 in 48 hours. Zero drama, zero dealer cuts. Unreal experience.", stars: 5 },
//   { name: "Rahul Verma", role: "Fleet Manager", quote: "We buy 4–6 cars a month on BidNDrive now. Saves us 15% vs traditional auctions.", stars: 5 },
// ];

// export default function HomePage() {
//   return (
//     <main className="bg-[#09090b]">
//       <HeroSection />

//       {/* ── Featured Auctions ── */}
//       <section className="mx-auto max-w-6xl px-6 py-24">
//         <div className="flex items-end justify-between mb-10">
//           <div>
//             <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Ending Soon</p>
//             <h2 className="text-3xl font-extrabold tracking-tight text-white">Featured Auctions</h2>
//           </div>
//           <Link href="/projects" className="text-sm text-white/50 hover:text-white transition-colors hidden md:block">
//             View all →
//           </Link>
//         </div>

//         <div className="grid md:grid-cols-3 gap-5">
//           {featuredCars.map((car) => (
//             <div key={car.id} className="group rounded-2xl bg-white/[0.03] border border-white/8 hover:border-orange-500/30 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.08)]">
//               <div className="relative h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
//                 <span className="text-6xl">{car.emoji}</span>
//                 <div className="absolute top-3 right-3 text-xs font-mono text-white/70 bg-black/50 px-2 py-1 rounded-full backdrop-blur-sm">{car.time}</div>
//                 <div className="absolute top-3 left-3 text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded-full">{car.tag}</div>
//               </div>
//               <div className="p-5 flex flex-col gap-3">
//                 <div>
//                   <h3 className="font-bold text-white">{car.name}</h3>
//                   <p className="text-xs text-white/35 mt-0.5">{car.miles} miles</p>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-xs text-white/30 uppercase tracking-wider">Current Bid</p>
//                     <p className="text-xl font-extrabold text-white">{car.price}</p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs text-white/30 uppercase tracking-wider">Bids</p>
//                     <p className="text-xl font-extrabold text-orange-400">{car.bids}</p>
//                   </div>
//                 </div>
//                 <Link href="/projects" className="block text-center py-2.5 text-xs font-bold uppercase tracking-widest text-white border border-white/10 hover:bg-white/5 rounded-xl transition-all duration-200 group-hover:border-orange-500/30">
//                   Bid Now →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── How It Works ── */}
//       <section className="border-t border-white/5 bg-white/[0.015]">
//         <div className="mx-auto max-w-6xl px-6 py-24">
//           <div className="text-center mb-14">
//             <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Simple Process</p>
//             <h2 className="text-3xl font-extrabold tracking-tight text-white">How BidNDrive Works</h2>
//           </div>
//           <div className="grid md:grid-cols-4 gap-8">
//             {howItWorks.map((item, i) => (
//               <div key={i} className="relative flex flex-col gap-4">
//                 {i < 3 && (
//                   <div className="hidden md:block absolute top-5 left-[calc(100%+0px)] w-full h-px bg-gradient-to-r from-orange-500/30 to-transparent" />
//                 )}
//                 <span className="text-4xl font-extrabold tracking-tight bg-gradient-to-br from-orange-400 to-red-500 bg-clip-text text-transparent leading-none">
//                   {item.step}
//                 </span>
//                 <h3 className="font-bold text-white">{item.title}</h3>
//                 <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ── Testimonials ── */}
//       <section className="mx-auto max-w-6xl px-6 py-24">
//         <div className="text-center mb-14">
//           <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Real Stories</p>
//           <h2 className="text-3xl font-extrabold tracking-tight text-white">Trusted by Thousands</h2>
//         </div>
//         <div className="grid md:grid-cols-3 gap-6">
//           {testimonials.map((t, i) => (
//             <div key={i} className="flex flex-col gap-4 p-6 rounded-2xl bg-white/[0.03] border border-white/8">
//               <div className="flex gap-0.5">
//                 {Array.from({ length: t.stars }).map((_, j) => (
//                   <span key={j} className="text-orange-400 text-sm">★</span>
//                 ))}
//               </div>
//               <p className="text-sm text-white/60 leading-relaxed">"{t.quote}"</p>
//               <div className="flex items-center gap-3 pt-1 border-t border-white/5">
//                 <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-500/30 to-red-600/20 border border-white/10 flex items-center justify-center text-sm font-bold text-white">
//                   {t.name[0]}
//                 </div>
//                 <div>
//                   <p className="text-sm font-semibold text-white">{t.name}</p>
//                   <p className="text-xs text-white/35">{t.role}</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── Bottom CTA ── */}
//       <section className="border-t border-white/5">
//         <div className="mx-auto max-w-6xl px-6 py-24 text-center flex flex-col items-center gap-6">
//           <p className="text-xs font-semibold uppercase tracking-widest text-orange-400">Get Started Today</p>
//           <h2 className="text-4xl font-extrabold tracking-tight text-white max-w-lg leading-tight">
//             Your next car is one bid away.
//           </h2>
//           <p className="text-white/40 text-sm max-w-sm">
//             Join 98,000+ registered bidders and find your dream car at the right price.
//           </p>
//           <div className="flex flex-wrap justify-center gap-4 mt-2">
//             <Link href="/register" className="px-7 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200">
//               Create Free Account
//             </Link>
//             <Link href="/projects" className="px-7 py-3 text-sm font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-all duration-200">
//               View Live Auctions
//             </Link>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }

import Link from "next/link";
import HeroSection from "./HeroSection";

const featuredCars = [
  {
    id: 1,
    name: "2022 BMW M4 Competition",
    miles: "11,400",
    price: "$64,200",
    bids: 21,
    time: "04:22:10",
    tag: "Reserve Met",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format",
    alt: "BMW M4 Competition"
  },
  {
    id: 2,
    name: "2021 Tesla Model S Plaid",
    miles: "9,800",
    price: "$72,000",
    bids: 47,
    time: "01:08:55",
    tag: "No Reserve",
       image: "https://tse3.mm.bing.net/th/id/OIP.qrl-3wSTM9YfnXLEzjjiQwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
    alt: "Tesla Model S Plaid"
  },
  {
    id: 3,
    name: "2020 Ford GT Heritage",
    miles: "320",
    price: "$540,000",
    bids: 8,
    time: "11:45:00",
    tag: "No Reserve",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format",
    alt: "Ford GT Heritage"
  },
];

const howItWorks = [
  { step: "01", title: "Create an Account", desc: "Sign up free in under 2 minutes. Verify your identity to unlock bidding.", icon: "👤" },
  { step: "02", title: "Browse Live Auctions", desc: "Explore hundreds of inspected, verified vehicles across all categories.", icon: "🔍" },
  { step: "03", title: "Place Your Bid", desc: "Bid in real-time with transparent pricing. No hidden fees, ever.", icon: <img src="data:image/webp;base64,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" alt="" /> },
  { step: "04", title: "Drive It Home", desc: "Win the auction, complete payment, and arrange delivery or pickup.", icon: <img src="https://tse3.mm.bing.net/th/id/OIP.qrl-3wSTM9YfnXLEzjjiQwHaE8?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" /> },
];

const testimonials = [
  { name: "Arjun Mehta", role: "First-time buyer", quote: "Found a pristine M3 for $8K under market. The whole process took 3 days.", stars: 5, initial: "AM" },
  { name: "Priya Sharma", role: "Car Enthusiast", quote: "Sold my GT3 in 48 hours. Zero drama, zero dealer cuts. Unreal experience.", stars: 5, initial: "PS" },
  { name: "Rahul Verma", role: "Fleet Manager", quote: "We buy 4–6 cars a month on BidNDrive now. Saves us 15% vs traditional auctions.", stars: 5, initial: "RV" },
];

export default function HomePage() {
  return (
    <main className="bg-[#0a0c10]">
      <HeroSection />

      {/* ── Featured Auctions with Images & Hover Effects ── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#2a7fff] mb-2 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2a7fff] animate-pulse"></span>
              ENDING SOON
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white">Featured Auctions</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] rounded-full mt-3"></div>
          </div>
          <Link href="/projects" className="group flex items-center gap-2 text-white/50 hover:text-white transition-all text-sm font-medium">
            View all auctions
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {featuredCars.map((car) => (
            <div
              key={car.id}
              className="group rounded-2xl bg-[#111317] border border-white/10 overflow-hidden transition-all duration-500 hover:border-[#2a7fff]/40 hover:shadow-[0_0_32px_rgba(42,127,255,0.2)] hover:-translate-y-2"
            >
              <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900">
                <img
                  src={car.image}
                  alt={car.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-md rounded-full px-3 py-1.5 text-xs font-mono font-bold text-white/90 border border-white/20 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                  {car.time}
                </div>
                <div className="absolute top-3 left-3 bg-[#2a7fff]/20 backdrop-blur-sm border border-[#2a7fff]/40 rounded-full px-3 py-1.5 text-xs font-bold text-[#2a7fff]">
                  {car.tag}
                </div>
              </div>
              <div className="p-6 flex flex-col gap-4">
                <div>
                  <h3 className="font-bold text-white text-xl group-hover:text-[#2a7fff] transition-colors">{car.name}</h3>
                  <p className="text-white/40 text-sm mt-1 flex items-center gap-1">
                    <span>📊</span> {car.miles} miles
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[11px] text-white/40 uppercase tracking-wider">Current Bid</p>
                    <p className="text-2xl font-extrabold text-white">{car.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] text-white/40 uppercase tracking-wider">Bids</p>
                    <p className="text-2xl font-extrabold text-[#2a7fff]">{car.bids}</p>
                  </div>
                </div>
                <Link
                  href="/projects"
                  className="flex items-center justify-center gap-2 py-3 text-sm font-bold uppercase tracking-wider text-white bg-white/5 hover:bg-[#2a7fff] border border-white/10 hover:border-[#2a7fff] rounded-xl transition-all duration-300 group-hover:shadow-lg"
                >
                  Bid Now
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works with Icons & Gradient ── */}
      {/* <section className="border-t border-white/5 bg-gradient-to-b from-[#0a0c10] to-[#0f1219]">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="text-center mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2a7fff] flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2a7fff]"></span>
              SIMPLE PROCESS
            </p>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-2">How BidNDrive Works</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] rounded-full mx-auto mt-4"></div>
          </div>
          <div className="grid md:grid-cols-4 gap-10 relative">
            <div className="hidden md:block absolute top-12 left-[10%] w-[76%] h-[2px] bg-gradient-to-r from-[#2a7fff]/40 via-[#2a7fff]/20 to-transparent"></div>
            
            {howItWorks.map((item, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group transition-all duration-300 hover:-translate-y-2">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2a7fff]/20 to-[#1a4faf]/10 flex items-center justify-center border border-[#2a7fff]/30 mb-5 group-hover:scale-110 transition-transform duration-300 group-hover:shadow-[0_0_20px_rgba(42,127,255,0.3)]">
                  <span className="text-4xl">{item.icon}</span>
                </div>
                <span className="text-5xl font-black bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent absolute -top-2 -left-2 opacity-20">
                  {item.step}
                </span>
                <h3 className="font-bold text-white text-xl mt-2 group-hover:text-[#2a7fff] transition-colors">{item.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-xs">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

<section className="relative border-t border-white/5 bg-gradient-to-b from-[#0a0c10] via-[#0d1016] to-[#0f1219] overflow-hidden">
  <div className="mx-auto max-w-7xl px-6 py-28">
    
    {/* Header */}
    <div className="text-center mb-20">
      <p className="text-xs font-bold uppercase tracking-widest text-[#2a7fff] flex items-center justify-center gap-2">
        <span className="w-1.5 h-1.5 rounded-full bg-[#2a7fff] animate-pulse"></span>
        SIMPLE PROCESS
      </p>

      <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-3">
        How <span className="bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent">BidNDrive</span> Works
      </h2>

      <div className="w-24 h-[3px] bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] rounded-full mx-auto mt-5"></div>
    </div>

    {/* Steps */}
    <div className="relative grid md:grid-cols-4 gap-12">
      
      {/* Connection line */}
      {/* <div className="hidden md:block absolute top-16 left-[8%] w-[84%] h-[2px] bg-gradient-to-r from-[#2a7fff]/40 via-[#2a7fff]/20 to-transparent"></div> */}

      {howItWorks.map((item, i) => (
        <div
          key={i}
          className="relative flex flex-col items-center text-center group transition-all duration-500 hover:-translate-y-3"
        >
          {/* Glow background */}
          <div className="absolute w-28 h-28 bg-[#2a7fff]/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition duration-500"></div>

          {/* Icon Box */}
          <div className="relative z-10 w-45 h-45 rounded-2xl bg-gradient-to-br from-[#2a7fff]/20 to-[#1a4faf]/10 flex items-center justify-center border border-[#2a7fff]/30 mb-6 
            group-hover:scale-110 group-hover:rotate-3 
            transition-all duration-500 
            group-hover:shadow-[0_0_30px_rgba(42,127,255,0.35)]"
          >
            <span className="text-4xl">{item.icon}</span>
          </div>

          {/* Step Number */}
          <span className="text-6xl font-black bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent absolute -top-4 -left-3 opacity-10 group-hover:opacity-20 transition">
            {item.step}
          </span>

          {/* Title */}
          <h3 className="font-semibold text-white text-xl mt-2 group-hover:text-[#2a7fff] transition-colors duration-300">
            {item.title}
          </h3>

          {/* Description */}
          <p className="text-white/40 text-sm leading-relaxed max-w-xs mt-2 group-hover:text-white/60 transition-colors duration-300">
            {item.desc}
          </p>

          {/* Bottom underline animation */}
          <div className="mt-4 w-0 h-[2px] bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] group-hover:w-16 transition-all duration-500"></div>
        </div>
      ))}
    </div>
  </div>

  {/* Background floating gradient */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#2a7fff]/10 blur-[120px] opacity-30 pointer-events-none"></div>
</section>
      {/* ── Testimonials with Enhanced Design ── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="text-center mb-16">
          <p className="text-xs font-bold uppercase tracking-widest text-[#2a7fff] flex items-center justify-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2a7fff]"></span>
            REAL STORIES
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-2">Trusted by Thousands</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] rounded-full mx-auto mt-4"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="flex flex-col gap-4 p-6 rounded-2xl bg-[#111317] border border-white/10 hover:border-[#2a7fff]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(42,127,255,0.25)] group"
            >
              <div className="flex gap-1">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-[#2a7fff] text-sm">★</span>
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/80 transition-colors">"{t.quote}"</p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10 mt-2">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2a7fff] to-[#1f5fcf] flex items-center justify-center text-white font-bold shadow-md">
                  {t.initial}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white group-hover:text-[#2a7fff] transition-colors">{t.name}</p>
                  <p className="text-xs text-white/40">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Bottom CTA with Blue Gradient ── */}
      {/* <section className="relative border-t border-white/5 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2a7fff]/5 to-transparent pointer-events-none"></div>
        <div className="mx-auto max-w-7xl px-6 py-24 text-center flex flex-col items-center gap-6 relative">
          <div className="inline-flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/10 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2a7fff] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2a7fff]"></span>
            </span>
            <span className="text-xs font-medium text-white/70">GET STARTED TODAY</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-2xl leading-tight">
            Your next car is{" "}
            <span className="bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent">
              one bid away
            </span>
            .
          </h2>
          <p className="text-white/50 text-base max-w-md">
            Join 98,000+ registered bidders and find your dream car at the right price.
          </p>
          <div className="flex flex-wrap justify-center gap-5 mt-4">
            <Link
              href="/register"
              className="px-8 py-4 rounded-xl text-white font-bold tracking-wide shadow-xl inline-flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(42,127,255,0.5)] bg-gradient-to-r from-[#2a7fff] to-[#1a5fcf]"
            >
              <span>✨</span>
              Create Free Account
            </Link>
            <Link
              href="/projects"
              className="px-7 py-4 rounded-xl text-white/70 hover:text-white border border-white/15 hover:border-[#2a7fff]/50 font-semibold transition-all duration-300 inline-flex items-center gap-2 backdrop-blur-sm hover:bg-white/5"
            >
              <span>🚗</span>
              View Live Auctions
            </Link>
          </div>
          <div className="flex gap-5 text-xs text-white/30 mt-6">
            <span className="flex items-center gap-1">✓ No hidden fees</span>
            <span className="flex items-center gap-1">✓ 24/7 support</span>
            <span className="flex items-center gap-1">✓ Verified sellers</span>
          </div>
        </div>
      </section> */}


<section className="relative border-t border-white/5 overflow-hidden">

 
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover"
  >
    <source src="cta_video.mp4" type="video/mp4" />
  </video>


 


  <div className="absolute inset-0 bg-gradient-to-r from-[#2a7fff]/20 via-transparent to-transparent"></div>


  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <h1 className="text-[80px] md:text-[180px] font-extrabold text-white/5 tracking-widest select-none">
      BIDNDRIVE
    </h1>
  </div>


  <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#2a7fff]/10 blur-[120px] opacity-40"></div>

  <div className="relative z-10 mx-auto max-w-7xl px-6 py-28 text-center flex flex-col items-center gap-6">

  
    <div className="inline-flex items-center gap-2 bg-white/5 rounded-full px-4 py-1.5 border border-white/10 backdrop-blur-md">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2a7fff] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2a7fff]"></span>
      </span>
    
    </div>

    {/* <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white max-w-2xl leading-tight">
      Your next car is{" "}
      <span className="bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent">
        one bid away
      </span>
      .
    </h2> */}

    <h2 className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white whitespace-nowrap leading-tight">
  Your next car is{" "}
  <span className="bg-gradient-to-r from-[#2a7fff] to-[#5fa3ff] bg-clip-text text-transparent">
    one bid away
  </span>.
</h2>

  

  
    <div className="flex flex-wrap justify-center gap-5 mt-4">
      <Link
        href="/register"
        className="group px-8 py-4 rounded-xl text-white font-bold tracking-wide shadow-xl inline-flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(42,127,255,0.6)] bg-gradient-to-r from-[#2a7fff] to-[#1a5fcf]"
      >
        <span className="group-hover:rotate-12 transition-transform"></span>
        Create Free Account
      </Link>

      <Link
        href="/projects"
        className="group px-7 py-4 rounded-xl text-white/70 hover:text-white border border-white/15 hover:border-[#2a7fff]/50 font-semibold transition-all duration-300 inline-flex items-center gap-2 backdrop-blur-md hover:bg-white/5 hover:scale-105"
      >
        <span className="group-hover:translate-x-1 transition-transform"></span>
        View Live Auctions
      </Link>
    </div>


    <div className="flex gap-5 text-xs text-white/30 mt-6">
      <span className="flex items-center gap-1 hover:text-white/60 transition">✓ No hidden fees</span>
      <span className="flex items-center gap-1 hover:text-white/60 transition">✓ 24/7 support</span>
      <span className="flex items-center gap-1 hover:text-white/60 transition">✓ Verified sellers</span>
    </div>

  </div>
</section>
  
    </main>
  );
}

