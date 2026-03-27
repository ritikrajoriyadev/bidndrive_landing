// import Link from "next/link";

// export default function HeroSection() {
//   const stats = [
//     { value: "12,400+", label: "Cars Sold" },
//     { value: "$2.1B", label: "Total Bids" },
//     { value: "98K+", label: "Registered Bidders" },
//     { value: "4.9★", label: "Avg. Rating" },
//   ];

//   return (
//     <section className="relative w-full min-h-[92vh] bg-[#09090b] overflow-hidden flex items-center">

//       {/* Background grid */}
//       <div
//         className="absolute inset-0 opacity-[0.03]"
//         style={{
//           backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
//                             linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
//           backgroundSize: "64px 64px",
//         }}
//       />

//       {/* Radial orange glow top-right */}
//       <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-orange-500/10 blur-[120px] pointer-events-none" />
//       {/* Subtle red glow bottom-left */}
//       <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-red-600/8 blur-[100px] pointer-events-none" />

//       <div className="relative mx-auto max-w-6xl px-6 py-24 w-full">
//         <div className="grid md:grid-cols-2 gap-12 items-center">

//           {/* LEFT: Text content */}
//           <div className="flex flex-col gap-7">
//             {/* Badge */}
//             <div className="flex items-center gap-2 w-fit">
//               <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold uppercase tracking-widest">
//                 <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
//                 Live Auctions Now
//               </span>
//             </div>

//             {/* Headline */}
//             <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.05]">
//               Bid Smart.
//               <br />
//               <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
//                 Drive Home.
//               </span>
//             </h1>

//             {/* Subheading */}
//             <p className="text-base text-white/50 leading-relaxed max-w-md">
//               BidNDrive is the transparent, fast-moving car auction platform where serious buyers meet verified sellers. No dealer fees. No surprises.
//             </p>

//             {/* CTAs */}
//             <div className="flex flex-wrap items-center gap-4 pt-1">
//               <Link
//                 href="/projects"
//                 className="px-6 py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_24px_rgba(249,115,22,0.4)] hover:shadow-[0_0_40px_rgba(249,115,22,0.65)] hover:-translate-y-0.5 transition-all duration-200"
//               >
//                 Browse Auctions →
//               </Link>
//               <Link
//                 href="/how-it-works"
//                 className="px-6 py-3 text-sm font-semibold text-white/60 hover:text-white border border-white/10 hover:border-white/25 rounded-lg transition-all duration-200"
//               >
//                 How It Works
//               </Link>
//             </div>

//             {/* Trust row */}
//             <div className="flex items-center gap-3 pt-2">
//               <div className="flex -space-x-2">
//                 {["🧑", "👩", "👨", "🧑‍🦱"].map((e, i) => (
//                   <span
//                     key={i}
//                     className="w-8 h-8 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-sm"
//                   >
//                     {e}
//                   </span>
//                 ))}
//               </div>
//               <p className="text-xs text-white/40">
//                 <span className="text-white/70 font-medium">4,200+ bidders</span> joined this week
//               </p>
//             </div>
//           </div>

//           {/* RIGHT: Featured auction card */}
//           <div className="relative">
//             {/* Glow behind card */}
//             <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/20 to-red-600/10 blur-2xl scale-95 opacity-60" />

//             <div className="relative rounded-2xl bg-white/[0.04] border border-white/10 overflow-hidden backdrop-blur-sm">
//               {/* Car image placeholder */}
//               <div className="relative bg-gradient-to-br from-zinc-800 to-zinc-900 h-52 flex items-center justify-center overflow-hidden">
//                 <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.12)_0%,transparent_70%)]" />
//                 <span className="text-8xl select-none">🚗</span>
//                 {/* Live badge */}
//                 <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-red-500/90 rounded-full text-xs font-bold text-white uppercase tracking-wide">
//                   <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
//                   Live
//                 </div>
//                 {/* Time left */}
//                 <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 rounded-full text-xs font-mono text-white/80 backdrop-blur-sm">
//                   02:14:33
//                 </div>
//               </div>

//               {/* Card body */}
//               <div className="p-5 flex flex-col gap-4">
//                 <div className="flex items-start justify-between gap-2">
//                   <div>
//                     <h3 className="font-bold text-white text-lg leading-tight">2023 Porsche 911 GT3</h3>
//                     <p className="text-sm text-white/40 mt-0.5">8,200 miles · Manual · RWD</p>
//                   </div>
//                   <span className="shrink-0 px-2 py-1 bg-orange-500/15 text-orange-400 text-xs font-semibold rounded-md border border-orange-500/20">
//                     No Reserve
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <div>
//                     <p className="text-xs text-white/35 uppercase tracking-widest mb-1">Current Bid</p>
//                     <p className="text-2xl font-extrabold tracking-tight text-white">
//                       $187,500
//                     </p>
//                   </div>
//                   <div className="text-right">
//                     <p className="text-xs text-white/35 uppercase tracking-widest mb-1">Bids</p>
//                     <p className="text-2xl font-extrabold tracking-tight text-orange-400">34</p>
//                   </div>
//                 </div>

//                 <Link
//                   href="/projects"
//                   className="block text-center py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl hover:opacity-90 transition-opacity"
//                 >
//                   Place a Bid
//                 </Link>
//               </div>
//             </div>

//             {/* Floating mini card */}
//             <div className="absolute -bottom-5 -left-5 hidden lg:flex items-center gap-3 px-4 py-3 bg-zinc-900 border border-white/10 rounded-xl shadow-2xl backdrop-blur-sm">
//               <span className="text-2xl">🏆</span>
//               <div>
//                 <p className="text-xs font-semibold text-white">Top Seller this week</p>
//                 <p className="text-xs text-white/40">AutoElite Motors · 12 cars</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Stats bar */}
//         <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
//           {stats.map((s) => (
//             <div key={s.label} className="bg-[#09090b] px-6 py-5 flex flex-col gap-1">
//               <span className="text-2xl font-extrabold tracking-tight text-white">{s.value}</span>
//               <span className="text-xs text-white/35 uppercase tracking-widest">{s.label}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


// "use client";
// import Link from "next/link";
// import { useEffect, useState } from "react";

// export default function HeroSection() {
//   const [timeLeft, setTimeLeft] = useState({ h: 2, m: 14, s: 33 });
//   const [bidCount, setBidCount] = useState(34);
//   const [currentBid, setCurrentBid] = useState(187500);
//   const [pulse, setPulse] = useState(false);
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//     const timer = setInterval(() => {
//       setTimeLeft((prev) => {
//         let { h, m, s } = prev;
//         s--;
//         if (s < 0) { s = 59; m--; }
//         if (m < 0) { m = 59; h--; }
//         if (h < 0) return prev;
//         return { h, m, s };
//       });
//     }, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   const pad = (n) => String(n).padStart(2, "0");

//   const stats = [
//     { value: "12,400+", label: "Cars Sold", icon: "🚘" },
//     { value: "$2.1B", label: "Total Bids", icon: "💰" },
//     { value: "98K+", label: "Registered Bidders", icon: "👥" },
//     { value: "4.9★", label: "Avg. Rating", icon: "⭐" },
//   ];

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;1,700&family=Inter:wght@400;500;600&display=swap');

//         :root {
//           --black: #060608;
//           --surface: #0d0d12;
//           --card: #111118;
//           --card2: #16161f;
//           --border: rgba(255,255,255,0.07);
//           --blue: #2a7fff;
//           --blue-light: #4d9fff;
//           --blue-dark: #1a5fcc;
//           --silver: #c8d4e0;
//           --silver-dim: #8899aa;
//           --chrome: linear-gradient(135deg, #c8d4e0 0%, #f0f4f8 40%, #8899aa 70%, #d0dce8 100%);
//           --glow-blue: rgba(42, 127, 255, 0.35);
//           --glow-blue2: rgba(77, 159, 255, 0.2);
//         }

//         .bnd-hero * { box-sizing: border-box; margin: 0; padding: 0; }
//         .bnd-hero { font-family: 'Inter', sans-serif; background: var(--black); color: white; min-height: 100vh; overflow: hidden; }

//         /* GRID BG */
//         .bnd-grid-bg {
//           position: absolute; inset: 0; pointer-events: none;
//           background-image:
//             linear-gradient(rgba(42,127,255,0.04) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(42,127,255,0.04) 1px, transparent 1px);
//           background-size: 60px 60px;
//         }

//         /* NOISE overlay */
//         .bnd-noise {
//           position: absolute; inset: 0; pointer-events: none; opacity: 0.025;
//           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
//         }

//         /* GLOWS */
//         .bnd-glow-tr { position: absolute; top: -80px; right: -80px; width: 550px; height: 550px; border-radius: 50%; background: radial-gradient(circle, rgba(42,127,255,0.18) 0%, transparent 70%); pointer-events: none; }
//         .bnd-glow-bl { position: absolute; bottom: -80px; left: -80px; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(26,95,204,0.12) 0%, transparent 70%); pointer-events: none; }
//         .bnd-glow-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 900px; height: 400px; background: radial-gradient(ellipse, rgba(42,127,255,0.04) 0%, transparent 60%); pointer-events: none; }

//         /* WRAPPER */
//         .bnd-wrap { position: relative; max-width: 1200px; margin: 0 auto; padding: 6rem 2rem 4rem; }

//         /* BADGE */
//         .bnd-badge {
//           display: inline-flex; align-items: center; gap: 8px;
//           padding: 6px 14px; border-radius: 100px;
//           background: rgba(42,127,255,0.08); border: 1px solid rgba(42,127,255,0.25);
//           color: var(--blue-light); font-family: 'Rajdhani', sans-serif;
//           font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase;
//           margin-bottom: 1.5rem;
//         }
//         .bnd-badge-dot {
//           width: 7px; height: 7px; border-radius: 50%; background: var(--blue-light);
//           animation: livePulse 1.5s ease-in-out infinite;
//         }
//         @keyframes livePulse {
//           0%, 100% { opacity: 1; transform: scale(1); }
//           50% { opacity: 0.4; transform: scale(0.7); }
//         }

//         /* GRID */
//         .bnd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center; }
//         @media (max-width: 900px) {
//           .bnd-grid { grid-template-columns: 1fr; }
//           .bnd-right { order: -1; }
//         }

//         /* HEADLINE */
//         .bnd-h1 {
//           font-family: 'Barlow Condensed', sans-serif;
//           font-size: clamp(3.2rem, 6vw, 5.2rem);
//           font-weight: 800;
//           line-height: 0.95;
//           letter-spacing: -0.01em;
//           color: white;
//           margin-bottom: 1.5rem;
//         }
//         .bnd-h1-chrome {
//           background: var(--chrome);
//           -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent;
//           background-clip: text;
//           display: block;
//         }
//         .bnd-h1-blue {
//           color: var(--blue-light);
//           -webkit-text-fill-color: var(--blue-light);
//           text-shadow: 0 0 40px rgba(42,127,255,0.5);
//           display: block;
//         }

//         /* SUBTEXT */
//         .bnd-sub {
//           font-size: 0.95rem; color: rgba(255,255,255,0.45); line-height: 1.7;
//           max-width: 420px; margin-bottom: 2rem;
//         }
//         .bnd-sub strong { color: rgba(255,255,255,0.7); font-weight: 600; }

//         /* CTAs */
//         .bnd-ctas { display: flex; gap: 12px; flex-wrap: wrap; margin-bottom: 2.5rem; }
//         .bnd-btn-primary {
//           display: inline-flex; align-items: center; gap: 8px;
//           padding: 13px 28px;
//           background: linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%);
//           border: 1px solid rgba(42,127,255,0.5);
//           border-radius: 10px;
//           color: white; font-family: 'Rajdhani', sans-serif;
//           font-size: 13px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
//           text-decoration: none;
//           box-shadow: 0 0 28px rgba(42,127,255,0.4), inset 0 1px 0 rgba(255,255,255,0.1);
//           transition: all 0.2s;
//         }
//         .bnd-btn-primary:hover { box-shadow: 0 0 48px rgba(42,127,255,0.65), inset 0 1px 0 rgba(255,255,255,0.15); transform: translateY(-2px); }

//         .bnd-btn-secondary {
//           display: inline-flex; align-items: center; gap: 8px;
//           padding: 13px 24px;
//           background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1);
//           border-radius: 10px; color: rgba(255,255,255,0.55);
//           font-family: 'Rajdhani', sans-serif; font-size: 13px; font-weight: 600;
//           letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none;
//           transition: all 0.2s;
//         }
//         .bnd-btn-secondary:hover { color: white; border-color: rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); }

//         /* TRUST ROW */
//         .bnd-trust { display: flex; align-items: center; gap: 12px; }
//         .bnd-avatars { display: flex; }
//         .bnd-avatar {
//           width: 32px; height: 32px; border-radius: 50%;
//           background: linear-gradient(135deg, rgba(42,127,255,0.15), rgba(255,255,255,0.05));
//           border: 1.5px solid rgba(42,127,255,0.3);
//           display: flex; align-items: center; justify-content: center;
//           font-size: 14px; margin-left: -8px;
//         }
//         .bnd-avatar:first-child { margin-left: 0; }
//         .bnd-trust-text { font-size: 12px; color: rgba(255,255,255,0.35); }
//         .bnd-trust-text strong { color: rgba(255,255,255,0.65); }

//         /* ---- CARD SIDE ---- */
//         .bnd-right { position: relative; }

//         .bnd-card-glow {
//           position: absolute; inset: -30px; border-radius: 28px;
//           background: radial-gradient(ellipse at center, rgba(42,127,255,0.2) 0%, transparent 70%);
//           filter: blur(20px); pointer-events: none;
//         }

//         .bnd-card {
//           position: relative;
//           background: var(--card);
//           border: 1px solid rgba(42,127,255,0.15);
//           border-radius: 20px; overflow: hidden;
//           box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03);
//         }

//         /* CAR IMAGE AREA */
//         .bnd-car-img {
//           position: relative; height: 220px;
//           background: linear-gradient(135deg, #0a0a14 0%, #0f1020 50%, #080810 100%);
//           display: flex; align-items: center; justify-content: center; overflow: hidden;
//         }
//         .bnd-car-grid {
//           position: absolute; inset: 0;
//           background-image:
//             linear-gradient(rgba(42,127,255,0.06) 1px, transparent 1px),
//             linear-gradient(90deg, rgba(42,127,255,0.06) 1px, transparent 1px);
//           background-size: 30px 30px;
//         }
//         .bnd-car-floor {
//           position: absolute; bottom: 0; left: 0; right: 0; height: 60px;
//           background: linear-gradient(to top, rgba(42,127,255,0.08), transparent);
//         }
//         .bnd-car-emoji { font-size: 90px; position: relative; z-index: 1; filter: drop-shadow(0 10px 30px rgba(42,127,255,0.4)); }
//         .bnd-car-reflection {
//           position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%) scaleY(-0.2);
//           font-size: 90px; opacity: 0.15; filter: blur(3px);
//         }

//         .bnd-live-badge {
//           position: absolute; top: 12px; left: 12px; z-index: 2;
//           display: flex; align-items: center; gap: 6px; padding: 5px 10px;
//           background: rgba(220,38,38,0.9); border-radius: 100px;
//           font-family: 'Rajdhani', sans-serif; font-size: 10px; font-weight: 700;
//           letter-spacing: 0.12em; text-transform: uppercase; color: white;
//           border: 1px solid rgba(255,255,255,0.15);
//         }

//         .bnd-timer {
//           position: absolute; top: 12px; right: 12px; z-index: 2;
//           display: flex; align-items: center; gap: 6px; padding: 5px 12px;
//           background: rgba(0,0,0,0.75); border-radius: 8px;
//           border: 1px solid rgba(42,127,255,0.25); backdrop-filter: blur(10px);
//           font-family: 'Rajdhani', sans-serif; font-size: 14px; font-weight: 700;
//           color: var(--blue-light); letter-spacing: 0.05em;
//         }

//         /* CARD BODY */
//         .bnd-card-body { padding: 20px; display: flex; flex-direction: column; gap: 16px; }

//         .bnd-car-meta { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
//         .bnd-car-name {
//           font-family: 'Barlow Condensed', sans-serif; font-size: 1.4rem;
//           font-weight: 700; color: white; line-height: 1.1; letter-spacing: 0.01em;
//         }
//         .bnd-car-sub { font-size: 12px; color: rgba(255,255,255,0.35); margin-top: 3px; font-family: 'Rajdhani', sans-serif; letter-spacing: 0.05em; }
//         .bnd-no-reserve {
//           flex-shrink: 0; padding: 4px 10px; border-radius: 6px;
//           background: rgba(42,127,255,0.1); border: 1px solid rgba(42,127,255,0.25);
//           color: var(--blue-light); font-size: 10px; font-family: 'Rajdhani', sans-serif;
//           font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase;
//         }

//         .bnd-bid-row { display: flex; align-items: flex-end; justify-content: space-between; }
//         .bnd-bid-label { font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.12em; font-family: 'Rajdhani', sans-serif; margin-bottom: 4px; }
//         .bnd-bid-amount {
//           font-family: 'Barlow Condensed', sans-serif; font-size: 2.2rem;
//           font-weight: 800; letter-spacing: -0.01em;
//           background: var(--chrome); -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent; background-clip: text;
//         }
//         .bnd-bids-count {
//           font-family: 'Barlow Condensed', sans-serif; font-size: 2.2rem;
//           font-weight: 800; color: var(--blue-light);
//           text-shadow: 0 0 20px rgba(42,127,255,0.5);
//         }

//         /* Progress bar */
//         .bnd-progress-wrap { background: rgba(255,255,255,0.05); border-radius: 4px; height: 3px; overflow: hidden; }
//         .bnd-progress-bar {
//           height: 100%; width: 68%;
//           background: linear-gradient(90deg, var(--blue-dark), var(--blue-light));
//           border-radius: 4px;
//           box-shadow: 0 0 8px rgba(42,127,255,0.6);
//         }
//         .bnd-progress-label { display: flex; justify-content: space-between; margin-top: 5px; font-size: 10px; color: rgba(255,255,255,0.25); font-family: 'Rajdhani', sans-serif; }

//         .bnd-bid-btn {
//           display: block; text-align: center; padding: 14px;
//           background: linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%);
//           border: 1px solid rgba(42,127,255,0.4);
//           border-radius: 12px; color: white; text-decoration: none;
//           font-family: 'Rajdhani', sans-serif; font-size: 14px; font-weight: 700;
//           letter-spacing: 0.12em; text-transform: uppercase;
//           box-shadow: 0 4px 20px rgba(42,127,255,0.35), inset 0 1px 0 rgba(255,255,255,0.12);
//           transition: all 0.2s;
//         }
//         .bnd-bid-btn:hover { box-shadow: 0 8px 30px rgba(42,127,255,0.55), inset 0 1px 0 rgba(255,255,255,0.15); transform: translateY(-1px); }

//         /* FLOATING CARD */
//         .bnd-float-card {
//           position: absolute; bottom: -16px; left: -20px;
//           display: flex; align-items: center; gap: 10px;
//           padding: 10px 16px; background: var(--card2);
//           border: 1px solid rgba(42,127,255,0.2); border-radius: 14px;
//           box-shadow: 0 8px 32px rgba(0,0,0,0.5);
//         }
//         .bnd-float-icon { font-size: 24px; }
//         .bnd-float-title { font-size: 11px; font-weight: 600; color: rgba(255,255,255,0.8); font-family: 'Rajdhani', sans-serif; letter-spacing: 0.04em; }
//         .bnd-float-sub { font-size: 10px; color: rgba(255,255,255,0.35); font-family: 'Rajdhani', sans-serif; }
//         .bnd-float-dot { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 6px rgba(34,197,94,0.8); }

//         /* STATS BAR */
//         .bnd-stats {
//           margin-top: 5rem;
//           display: grid; grid-template-columns: repeat(4, 1fr);
//           border: 1px solid rgba(42,127,255,0.1);
//           border-radius: 16px; overflow: hidden;
//           background: rgba(42,127,255,0.03);
//         }
//         @media (max-width: 600px) { .bnd-stats { grid-template-columns: repeat(2, 1fr); } }

//         .bnd-stat {
//           padding: 20px 24px;
//           border-right: 1px solid rgba(255,255,255,0.04);
//           position: relative; overflow: hidden;
//         }
//         .bnd-stat:last-child { border-right: none; }
//         .bnd-stat::before {
//           content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
//           background: linear-gradient(90deg, transparent, rgba(42,127,255,0.3), transparent);
//         }
//         .bnd-stat-icon { font-size: 18px; margin-bottom: 8px; }
//         .bnd-stat-val {
//           font-family: 'Barlow Condensed', sans-serif; font-size: 1.8rem;
//           font-weight: 800; color: white; letter-spacing: -0.01em;
//           background: var(--chrome); -webkit-background-clip: text;
//           -webkit-text-fill-color: transparent; background-clip: text;
//         }
//         .bnd-stat-label { font-size: 10px; color: rgba(255,255,255,0.3); text-transform: uppercase; letter-spacing: 0.12em; font-family: 'Rajdhani', sans-serif; margin-top: 2px; }

//         /* SCROLL LINE */
//         .bnd-divider {
//           position: absolute; left: 50%; top: 0; bottom: 0; width: 1px;
//           background: linear-gradient(to bottom, transparent 0%, rgba(42,127,255,0.15) 30%, rgba(42,127,255,0.15) 70%, transparent 100%);
//           pointer-events: none;
//         }

//         /* ANIMATIONS */
//         @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
//         .anim-1 { animation: fadeUp 0.7s ease both 0.05s; }
//         .anim-2 { animation: fadeUp 0.7s ease both 0.15s; }
//         .anim-3 { animation: fadeUp 0.7s ease both 0.25s; }
//         .anim-4 { animation: fadeUp 0.7s ease both 0.35s; }
//         .anim-5 { animation: fadeUp 0.7s ease both 0.45s; }
//         .anim-6 { animation: fadeUp 0.7s ease both 0.55s; }
//         .anim-r { animation: fadeUp 0.8s ease both 0.3s; }

//         @media (max-width: 900px) {
//           .bnd-float-card { display: none; }
//           .bnd-wrap { padding: 4rem 1.25rem 3rem; }
//           .bnd-divider { display: none; }
//         }
//       `}</style>

//       <section className="bnd-hero" style={{ position: "relative" }}>
//         <div className="bnd-grid-bg" />
//         <div className="bnd-noise" />
//         <div className="bnd-glow-tr" />
//         <div className="bnd-glow-bl" />
//         <div className="bnd-glow-center" />

//         <div className="bnd-wrap">
//           <div className="bnd-grid">

//             {/* LEFT */}
//             <div>
//               <div className="bnd-badge anim-1">
//                 <div className="bnd-badge-dot" />
//                 Live Auctions Now
//               </div>

//               <h1 className="bnd-h1 anim-2">
//                 <span>Bid Smart.</span>
//                 <span className="bnd-h1-chrome">Drive Home.</span>
//                 <span className="bnd-h1-blue" style={{ fontSize: "55%", fontWeight: 600, letterSpacing: "0.06em", marginTop: "0.3em" }}>
//                   — No dealer fees. No surprises.
//                 </span>
//               </h1>

//               <p className="bnd-sub anim-3">
//                 BidNDrive is the transparent, fast-moving car auction platform where{" "}
//                 <strong>serious buyers</strong> meet <strong>verified sellers</strong>.
//                 Real-time bidding. Instant results.
//               </p>

//               <div className="bnd-ctas anim-4">
//                 <Link href="/auctions" className="bnd-btn-primary">
//                   Browse Auctions →
//                 </Link>
//                 <Link href="/how-it-works" className="bnd-btn-secondary">
//                   How It Works
//                 </Link>
//               </div>

//               <div className="bnd-trust anim-5">
//                 <div className="bnd-avatars">
//                   {["🧑", "👩", "👨", "🧑‍🦱"].map((e, i) => (
//                     <div key={i} className="bnd-avatar">{e}</div>
//                   ))}
//                 </div>
//                 <p className="bnd-trust-text">
//                   <strong>4,200+ bidders</strong> joined this week
//                 </p>
//               </div>
//             </div>

//             {/* RIGHT: Auction Card */}
//             <div className="bnd-right anim-r">
//               <div className="bnd-card-glow" />

//               <div className="bnd-card">
//                 {/* Image */}
//                 <div className="bnd-car-img">
//                   <div className="bnd-car-grid" />
//                   <div className="bnd-car-floor" />
//                   <div className="bnd-live-badge">
//                     <div className="bnd-badge-dot" />
//                     Live
//                   </div>
//                   <div className="bnd-timer">
//                     🕐 {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
//                   </div>
//                   <div className="bnd-car-emoji">
//                     <img src="/hero-img.png" alt="" />
//                   </div>
//                   <div className="bnd-car-reflection">🏎️</div>
//                 </div>

//                 {/* Body */}
//                 <div className="bnd-card-body">
//                   <div className="bnd-car-meta">
//                     <div>
//                       <div className="bnd-car-name">2023 Porsche 911 GT3</div>
//                       <div className="bnd-car-sub">8,200 mi · Manual · RWD · Verified</div>
//                     </div>
//                     <div className="bnd-no-reserve">No Reserve</div>
//                   </div>

//                   <div className="bnd-bid-row">
//                     <div>
//                       <div className="bnd-bid-label">Current Bid</div>
//                       <div className="bnd-bid-amount">${currentBid.toLocaleString()}</div>
//                     </div>
//                     <div style={{ textAlign: "right" }}>
//                       <div className="bnd-bid-label">Total Bids</div>
//                       <div className="bnd-bids-count">{bidCount}</div>
//                     </div>
//                   </div>

//                   <div>
//                     <div className="bnd-progress-wrap">
//                       <div className="bnd-progress-bar" />
//                     </div>
//                     <div className="bnd-progress-label">
//                       <span>Reserve: $165,000</span>
//                       <span>Buy Now: $220,000</span>
//                     </div>
//                   </div>

//                   <Link href="/bid/911-gt3" className="bnd-bid-btn">
//                     ⚡ Place a Bid Now
//                   </Link>
//                 </div>
//               </div>

//               {/* Floating card */}
//               {/* <div className="bnd-float-card">
//                 <div className="bnd-float-icon">🏆</div>
//                 <div>
//                   <div className="bnd-float-title">Top Seller This Week</div>
//                   <div className="bnd-float-sub">AutoElite Motors · 12 cars</div>
//                 </div>
//                 <div className="bnd-float-dot" />
//               </div> */}
//             </div>
//           </div>

//           {/* STATS BAR */}
//           <div className="bnd-stats anim-6">
//             {stats.map((s) => (
//               <div key={s.label} className="bnd-stat">
//                 <div className="bnd-stat-icon">{s.icon}</div>
//                 <div className="bnd-stat-val">{s.value}</div>
//                 <div className="bnd-stat-label">{s.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }



"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function HeroSection() {
  const [timeLeft, setTimeLeft] = useState({ h: 2, m: 14, s: 33 });
  const [bidCount, setBidCount] = useState(34);
  const [currentBid, setCurrentBid] = useState(187500);
  const [mounted, setMounted] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  // Stats counter states
  const [carsSold, setCarsSold] = useState(0);
  const [totalBids, setTotalBids] = useState(0);
  const [registeredBidders, setRegisteredBidders] = useState(0);
  const [avgRating, setAvgRating] = useState(0);

  useEffect(() => {
    setMounted(true);
    
    // Timer for countdown
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return prev;
        return { h, m, s };
      });
    }, 1000);
    
    // Animated counters - start from 0 and go to target values
    const targetValues = {
      carsSold: 12400,
      totalBids: 2100000000, // $2.1B in dollars
      registeredBidders: 98000,
      avgRating: 4.9
    };
    
    // Counter animation for cars sold
    const carsSoldInterval = setInterval(() => {
      setCarsSold(prev => {
        const increment = Math.ceil(targetValues.carsSold / 50);
        const newValue = prev + increment;
        return newValue >= targetValues.carsSold ? targetValues.carsSold : newValue;
      });
    }, 30);
    
    // Counter animation for total bids (in millions for display)
    const totalBidsInterval = setInterval(() => {
      setTotalBids(prev => {
        const increment = Math.ceil(targetValues.totalBids / 50);
        const newValue = prev + increment;
        return newValue >= targetValues.totalBids ? targetValues.totalBids : newValue;
      });
    }, 30);
    
    // Counter animation for registered bidders
    const biddersInterval = setInterval(() => {
      setRegisteredBidders(prev => {
        const increment = Math.ceil(targetValues.registeredBidders / 50);
        const newValue = prev + increment;
        return newValue >= targetValues.registeredBidders ? targetValues.registeredBidders : newValue;
      });
    }, 30);
    
    // Counter animation for avg rating
    const ratingInterval = setInterval(() => {
      setAvgRating(prev => {
        const newValue = prev + 0.098;
        return newValue >= targetValues.avgRating ? targetValues.avgRating : newValue;
      });
    }, 30);
    
    return () => {
      clearInterval(timer);
      clearInterval(carsSoldInterval);
      clearInterval(totalBidsInterval);
      clearInterval(biddersInterval);
      clearInterval(ratingInterval);
    };
  }, []);

  // Format numbers with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };
  
  // Format total bids for display (in billions)
  const formatTotalBids = (num: number) => {
    if (num >= 1000000000) {
      return `$${(num / 1000000000).toFixed(1)}B`;
    }
    return `$${(num / 1000000).toFixed(1)}M`;
  };
  
  // Format rating with one decimal
  const formatRating = (num: number) => {
    return `${num.toFixed(1)}★`;
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  const stats = [
    { 
      value: formatNumber(carsSold), 
      label: "Cars Sold", 
      icon: "🚘",
      target: 12400,
      suffix: "+"
    },
    { 
      value: formatTotalBids(totalBids), 
      label: "Total Bids", 
      icon: "💰",
      target: 2.1,
      suffix: "B"
    },
    { 
      value: formatNumber(registeredBidders), 
      label: "Registered Bidders", 
      icon: "👥",
      target: 98000,
      suffix: "+"
    },
    { 
      value: formatRating(avgRating), 
      label: "Avg. Rating", 
      icon: "⭐",
      target: 4.9,
      suffix: "★"
    },
  ];

  return (
    <>
      <style>{`
        /* Premium Google Fonts - Modern & Dynamic */
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@400;500;600;700&display=swap');

        :root {
          --black: #060608;
          --surface: #0d0d12;
          --card: #111118;
          --card2: #16161f;
          --border: rgba(255,255,255,0.07);
          --blue: #2a7fff;
          --blue-light: #4d9fff;
          --blue-dark: #1a5fcc;
          --silver: #c8d4e0;
          --silver-dim: #8899aa;
          --chrome: linear-gradient(135deg, #c8d4e0 0%, #f0f4f8 40%, #8899aa 70%, #d0dce8 100%);
          --glow-blue: rgba(42, 127, 255, 0.35);
          --glow-blue2: rgba(77, 159, 255, 0.2);
        }

        .bnd-hero * { box-sizing: border-box; margin: 0; padding: 0; }
        .bnd-hero { 
          font-family: 'Plus Jakarta Sans', 'Inter', sans-serif; 
          background: var(--black); 
          color: white; 
          min-height: 100vh; 
          overflow: hidden; 
          position: relative;
        }

        /* GRID BG */
        .bnd-grid-bg {
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(42,127,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42,127,255,0.04) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        /* NOISE overlay */
        .bnd-noise {
          position: absolute; inset: 0; pointer-events: none; opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        /* GLOWS */
        .bnd-glow-tr { position: absolute; top: -80px; right: -80px; width: 550px; height: 550px; border-radius: 50%; background: radial-gradient(circle, rgba(42,127,255,0.18) 0%, transparent 70%); pointer-events: none; }
        .bnd-glow-bl { position: absolute; bottom: -80px; left: -80px; width: 400px; height: 400px; border-radius: 50%; background: radial-gradient(circle, rgba(26,95,204,0.12) 0%, transparent 70%); pointer-events: none; }
        .bnd-glow-center { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 900px; height: 400px; background: radial-gradient(ellipse, rgba(42,127,255,0.04) 0%, transparent 60%); pointer-events: none; }

        /* WRAPPER */
        .bnd-wrap { position: relative; max-width: 1200px; margin: 0 auto; padding: 6rem 2rem 4rem; }

        /* BADGE */
        .bnd-badge {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 8px 18px; border-radius: 100px;
          background: rgba(42,127,255,0.1); border: 1px solid rgba(42,127,255,0.3);
          color: var(--blue-light); font-family: 'Space Grotesk', monospace;
          font-size: 12px; font-weight: 600; letter-spacing: 0.02em; text-transform: uppercase;
          margin-bottom: 1.8rem;
          backdrop-filter: blur(4px);
        }
        .bnd-badge-dot {
          width: 8px; height: 8px; border-radius: 50%; background: var(--blue-light);
          animation: livePulse 1.5s ease-in-out infinite;
        }
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(0.7); }
        }

        /* GRID */
        .bnd-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 3.5rem; align-items: center; }
        @media (max-width: 900px) {
          .bnd-grid { grid-template-columns: 1fr; }
          .bnd-right { order: -1; }
        }

        /* HEADLINE - Premium Typography */
        .bnd-h1 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(3.2rem, 7vw, 5.6rem);
          font-weight: 700;
          line-height: 1.05;
          letter-spacing: -0.02em;
          color: white;
          margin-bottom: 1.5rem;
        }
        .bnd-h1-chrome {
          background: linear-gradient(135deg, #e6f0ff 0%, #c0d4ff 30%, #8ab3ff 70%, #c0e0ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: block;
          font-weight: 800;
        }
        .bnd-h1-blue {
          color: var(--blue-light);
          -webkit-text-fill-color: var(--blue-light);
          text-shadow: 0 0 30px rgba(77,159,255,0.4);
          display: inline-block;
          font-weight: 700;
          background: linear-gradient(135deg, #4d9fff, #2a7fff);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .bnd-h1-sub {
          font-size: 0.45em;
          font-weight: 500;
          letter-spacing: -0.01em;
          display: block;
          margin-top: 0.5rem;
          color: rgba(255,255,255,0.6);
          -webkit-text-fill-color: rgba(255,255,255,0.6);
          text-shadow: none;
        }

        /* SUBTEXT */
        .bnd-sub {
          font-size: 1rem; color: rgba(255,255,255,0.55); line-height: 1.6;
          max-width: 460px; margin-bottom: 2rem;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 400;
        }
        .bnd-sub strong { color: white; font-weight: 600; }

        /* CTAs */
        .bnd-ctas { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 2.8rem; }
        .bnd-btn-primary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 32px;
          background: linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%);
          border: 1px solid rgba(42,127,255,0.5);
          border-radius: 12px;
          color: white; font-family: 'Space Grotesk', monospace;
          font-size: 13px; font-weight: 600; letter-spacing: 0.02em; text-transform: uppercase;
          text-decoration: none;
          box-shadow: 0 0 28px rgba(42,127,255,0.3), inset 0 1px 0 rgba(255,255,255,0.1);
          transition: all 0.25s ease;
        }
        .bnd-btn-primary:hover { 
          box-shadow: 0 0 48px rgba(42,127,255,0.65), inset 0 1px 0 rgba(255,255,255,0.15); 
          transform: translateY(-2px); 
          background: linear-gradient(135deg, #3a8fff, #2a6fef);
        }

        .bnd-btn-secondary {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 28px;
          background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px; color: rgba(255,255,255,0.7);
          font-family: 'Space Grotesk', monospace; font-size: 13px; font-weight: 500;
          letter-spacing: 0.02em; text-transform: uppercase; text-decoration: none;
          transition: all 0.2s;
          backdrop-filter: blur(8px);
        }
        .bnd-btn-secondary:hover { 
          color: white; border-color: rgba(42,127,255,0.4); 
          background: rgba(42,127,255,0.1); 
          transform: translateY(-2px);
        }

        /* TRUST ROW */
        .bnd-trust { display: flex; align-items: center; gap: 12px; }
        .bnd-avatars { display: flex; }
        .bnd-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          background: linear-gradient(135deg, rgba(42,127,255,0.2), rgba(255,255,255,0.08));
          border: 1.5px solid rgba(42,127,255,0.4);
          display: flex; align-items: center; justify-content: center;
          font-size: 16px; margin-left: -8px; backdrop-filter: blur(4px);
        }
        .bnd-avatar:first-child { margin-left: 0; }
        .bnd-trust-text { font-size: 13px; color: rgba(255,255,255,0.4); font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 500; }
        .bnd-trust-text strong { color: white; font-weight: 600; }

        /* ---- CARD SIDE ---- */
        .bnd-right { position: relative; }

        .bnd-card-glow {
          position: absolute; inset: -30px; border-radius: 32px;
          background: radial-gradient(ellipse at center, rgba(42,127,255,0.25) 0%, transparent 70%);
          filter: blur(25px); pointer-events: none; opacity: 0.7;
        }

        .bnd-card {
          position: relative;
          background: linear-gradient(145deg, rgba(17,17,24,0.9), rgba(13,13,18,0.95));
          border: 1px solid rgba(42,127,255,0.2);
          border-radius: 28px; overflow: hidden;
          box-shadow: 0 30px 70px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05);
          backdrop-filter: blur(4px);
        }

        /* CAR IMAGE AREA */
        .bnd-car-img {
          position: relative; height: 240px;
          background: linear-gradient(145deg, #0a0a16 0%, #0c0c1a 50%, #080812 100%);
          display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .bnd-car-grid {
          position: absolute; inset: 0;
          background-image:
            linear-gradient(rgba(42,127,255,0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(42,127,255,0.08) 1px, transparent 1px);
          background-size: 30px 30px;
        }
        .bnd-car-floor {
          position: absolute; bottom: 0; left: 0; right: 0; height: 70px;
          background: linear-gradient(to top, rgba(42,127,255,0.12), transparent);
        }
        .bnd-car-emoji { 
          font-size: 100px; position: relative; z-index: 1; 
          filter: drop-shadow(0 15px 25px rgba(42,127,255,0.3));
          transition: transform 0.3s ease;
        }
        .bnd-car-emoji img {
          width: 400px;
          transition: transform 0.4s ease;
        }
        .bnd-card:hover .bnd-car-emoji img {
          transform: scale(1.02);
        }
        .bnd-car-reflection {
          position: absolute; bottom: 12px; left: 50%; transform: translateX(-50%) scaleY(-0.2);
          font-size: 100px; opacity: 0.12; filter: blur(4px); pointer-events: none;
        }

        .bnd-live-badge {
          position: absolute; top: 16px; left: 16px; z-index: 2;
          display: flex; align-items: center; gap: 6px; padding: 6px 12px;
          background: rgba(220,38,38,0.85); border-radius: 100px;
          font-family: 'Space Grotesk', monospace; font-size: 11px; font-weight: 600;
          letter-spacing: 0.02em; text-transform: uppercase; color: white;
          border: 1px solid rgba(255,255,255,0.2); backdrop-filter: blur(4px);
        }

        .bnd-timer {
          position: absolute; top: 16px; right: 16px; z-index: 2;
          display: flex; align-items: center; gap: 6px; padding: 6px 14px;
          background: rgba(0,0,0,0.7); border-radius: 100px;
          border: 1px solid rgba(42,127,255,0.35); backdrop-filter: blur(12px);
          font-family: 'Space Grotesk', monospace; font-size: 15px; font-weight: 700;
          color: var(--blue-light); letter-spacing: 0.02em;
        }

        /* CARD BODY */
        .bnd-card-body { padding: 24px; display: flex; flex-direction: column; gap: 20px; }

        .bnd-car-meta { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
        .bnd-car-name {
          font-family: 'Space Grotesk', sans-serif; font-size: 1.6rem;
          font-weight: 700; color: white; line-height: 1.2; letter-spacing: -0.01em;
        }
        .bnd-car-sub { font-size: 12px; color: rgba(255,255,255,0.45); margin-top: 4px; font-family: 'Plus Jakarta Sans', sans-serif; font-weight: 500; letter-spacing: 0.01em; }
        .bnd-no-reserve {
          flex-shrink: 0; padding: 4px 12px; border-radius: 8px;
          background: rgba(42,127,255,0.12); border: 1px solid rgba(42,127,255,0.3);
          color: var(--blue-light); font-size: 11px; font-family: 'Space Grotesk', monospace;
          font-weight: 600; letter-spacing: 0.02em; text-transform: uppercase;
        }

        .bnd-bid-row { display: flex; align-items: flex-end; justify-content: space-between; }
        .bnd-bid-label { font-size: 11px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 0.04em; font-family: 'Space Grotesk', monospace; margin-bottom: 6px; font-weight: 500; }
        .bnd-bid-amount {
          font-family: 'Space Grotesk', sans-serif; font-size: 2.4rem;
          font-weight: 700; letter-spacing: -0.01em;
          background: linear-gradient(135deg, #fff, #c0d0ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent; background-clip: text;
        }
        .bnd-bids-count {
          font-family: 'Space Grotesk', sans-serif; font-size: 2.4rem;
          font-weight: 700; color: var(--blue-light);
          text-shadow: 0 0 15px rgba(42,127,255,0.4);
        }

        /* Progress bar */
        .bnd-progress-wrap { background: rgba(255,255,255,0.08); border-radius: 8px; height: 4px; overflow: hidden; }
        .bnd-progress-bar {
          height: 100%; width: 68%;
          background: linear-gradient(90deg, var(--blue-dark), var(--blue-light));
          border-radius: 8px;
          box-shadow: 0 0 8px rgba(42,127,255,0.6);
        }
        .bnd-progress-label { display: flex; justify-content: space-between; margin-top: 8px; font-size: 11px; color: rgba(255,255,255,0.3); font-family: 'Space Grotesk', monospace; font-weight: 500; letter-spacing: 0.02em; }

        .bnd-bid-btn {
          display: block; text-align: center; padding: 15px;
          background: linear-gradient(135deg, var(--blue) 0%, var(--blue-dark) 100%);
          border: none;
          border-radius: 16px; color: white; text-decoration: none;
          font-family: 'Space Grotesk', monospace; font-size: 14px; font-weight: 600;
          letter-spacing: 0.04em; text-transform: uppercase;
          box-shadow: 0 8px 20px rgba(42,127,255,0.3), inset 0 1px 0 rgba(255,255,255,0.1);
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .bnd-bid-btn:hover { 
          box-shadow: 0 12px 30px rgba(42,127,255,0.55), inset 0 1px 0 rgba(255,255,255,0.15); 
          transform: translateY(-2px);
          background: linear-gradient(135deg, #3a8fff, #2a6fef);
        }

        /* STATS BAR - Enhanced */
        .bnd-stats {
          margin-top: 5rem;
          display: grid; grid-template-columns: repeat(4, 1fr);
          border: 1px solid rgba(42,127,255,0.12);
          border-radius: 24px; overflow: hidden;
          background: rgba(42,127,255,0.02);
          backdrop-filter: blur(8px);
        }
        @media (max-width: 600px) { .bnd-stats { grid-template-columns: repeat(2, 1fr); } }

        .bnd-stat {
          padding: 24px 20px;
          border-right: 1px solid rgba(255,255,255,0.04);
          position: relative; overflow: hidden;
          transition: all 0.2s;
        }
        .bnd-stat:last-child { border-right: none; }
        .bnd-stat:hover {
          background: rgba(42,127,255,0.05);
        }
        .bnd-stat-icon { font-size: 24px; margin-bottom: 12px; opacity: 0.8; }
        .bnd-stat-val {
          font-family: 'Space Grotesk', sans-serif; font-size: 2rem;
          font-weight: 700; color: white; letter-spacing: -0.01em;
          background: linear-gradient(135deg, #fff, #c0d0ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent; background-clip: text;
          margin-bottom: 4px;
        }
        .bnd-stat-label { font-size: 11px; color: rgba(255,255,255,0.45); text-transform: uppercase; letter-spacing: 0.04em; font-family: 'Space Grotesk', monospace; font-weight: 500; }

        /* ANIMATIONS */
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .anim-1 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.05s; }
        .anim-2 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.15s; }
        .anim-3 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.25s; }
        .anim-4 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.35s; }
        .anim-5 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.45s; }
        .anim-6 { animation: fadeUp 0.7s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.55s; }
        .anim-r { animation: fadeUp 0.8s cubic-bezier(0.2, 0.9, 0.4, 1.1) both 0.3s; }

        /* RESPONSIVE TWEAKS */
        @media (max-width: 900px) {
          .bnd-wrap { padding: 4rem 1.5rem 3rem; }
          .bnd-h1 { margin-bottom: 1rem; }
          .bnd-sub { max-width: 100%; font-size: 0.95rem; }
          .bnd-car-name { font-size: 1.4rem; }
          .bnd-bid-amount, .bnd-bids-count { font-size: 2rem; }
        }
        @media (max-width: 480px) {
          .bnd-btn-primary, .bnd-btn-secondary { width: 100%; justify-content: center; }
          .bnd-ctas { gap: 12px; }
          .bnd-stat-val { font-size: 1.6rem; }
          .bnd-stat-icon { font-size: 20px; }
        }
      `}</style>

      <section className="bnd-hero" style={{ position: "relative" }}>
        <div className="bnd-grid-bg" />
        <div className="bnd-noise" />
        <div className="bnd-glow-tr" />
        <div className="bnd-glow-bl" />
        <div className="bnd-glow-center" />

        <div className="bnd-wrap">
          <div className="bnd-grid">

            {/* LEFT */}
            <div>
              <div className="bnd-badge anim-1">
                <div className="bnd-badge-dot" />
                Live Auctions Now
              </div>

              <h1 className="bnd-h1 anim-2">
                <span>Bid Smart.</span>
                <span className="bnd-h1-chrome">Drive Home.</span>
                <span className="bnd-h1-sub">— No dealer fees. No surprises.</span>
              </h1>

              <p className="bnd-sub anim-3">
                BidNDrive is the transparent, fast-moving car auction platform where{" "}
                <strong>serious buyers</strong> meet <strong>verified sellers</strong>.
                Real-time bidding. Instant results.
              </p>

              <div className="bnd-ctas anim-4">
                <Link href="/auctions" className="bnd-btn-primary">
                  Browse Auctions →
                </Link>
                <Link href="/how-it-works" className="bnd-btn-secondary">
                  How It Works
                </Link>
              </div>

              <div className="bnd-trust anim-5">
                <div className="bnd-avatars">
                  {["🧑", "👩", "👨", "🧑‍🦱"].map((e, i) => (
                    <div key={i} className="bnd-avatar">{e}</div>
                  ))}
                </div>
                <p className="bnd-trust-text">
                  <strong>4,200+ bidders</strong> joined this week
                </p>
              </div>
            </div>

            {/* RIGHT: Auction Card */}
            <div className="bnd-right anim-r">
              <div className="bnd-card-glow" />

              <div className="bnd-card">
                {/* Image */}
                <div className="bnd-car-img">
                  <div className="bnd-car-grid" />
                  <div className="bnd-car-floor" />
                  <div className="bnd-live-badge">
                    <div className="bnd-badge-dot" />
                    Live
                  </div>
                  <div className="bnd-timer">
                    🕐 {pad(timeLeft.h)}:{pad(timeLeft.m)}:{pad(timeLeft.s)}
                  </div>
                  <div className="bnd-car-emoji">
                    {!imageError ? (
                      <img 
                        src="/hero-img.png" 
                        alt="Porsche 911 GT3"
                        onError={() => setImageError(true)}
                      />
                    ) : (
                      <span style={{ fontSize: "80px" }}>🏎️</span>
                    )}
                  </div>
                  <div className="bnd-car-reflection">🏎️</div>
                </div>

                {/* Body */}
                <div className="bnd-card-body">
                  <div className="bnd-car-meta">
                    <div>
                      <div className="bnd-car-name">2023 Porsche 911 GT3</div>
                      <div className="bnd-car-sub">8,200 mi · Manual · RWD · Verified</div>
                    </div>
                    <div className="bnd-no-reserve">No Reserve</div>
                  </div>

                  <div className="bnd-bid-row">
                    <div>
                      <div className="bnd-bid-label">Current Bid</div>
                      <div className="bnd-bid-amount">${currentBid.toLocaleString()}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div className="bnd-bid-label">Total Bids</div>
                      <div className="bnd-bids-count">{bidCount}</div>
                    </div>
                  </div>

                  <div>
                    <div className="bnd-progress-wrap">
                      <div className="bnd-progress-bar" />
                    </div>
                    <div className="bnd-progress-label">
                      <span>Reserve: $165,000</span>
                      <span>Buy Now: $220,000</span>
                    </div>
                  </div>

                  <Link href="/bid/911-gt3" className="bnd-bid-btn">
                    ⚡ Place a Bid Now
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <div className="bnd-stats anim-6">
            {stats.map((s) => (
              <div key={s.label} className="bnd-stat">
                <div className="bnd-stat-icon">{s.icon}</div>
                <div className="bnd-stat-val">{s.value}</div>
                <div className="bnd-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}