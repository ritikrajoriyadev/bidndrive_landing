"use client";

import { useState } from "react";
import Link from "next/link";

const cars = [
  { id: 1, name: "2023 Porsche 911 GT3", miles: "8,200", price: "$187,500", bids: 34, time: "02:14:33", tag: "No Reserve", category: "Sports", emoji: "🏎️" },
  { id: 2, name: "2022 BMW M4 Competition", miles: "11,400", price: "$64,200", bids: 21, time: "04:22:10", tag: "Reserve Met", category: "Sports", emoji: "🚘" },
  { id: 3, name: "2021 Tesla Model S Plaid", miles: "9,800", price: "$72,000", bids: 47, time: "01:08:55", tag: "No Reserve", category: "EV", emoji: "⚡" },
  { id: 4, name: "2020 Ford GT Heritage", miles: "320", price: "$540,000", bids: 8, time: "11:45:00", tag: "No Reserve", category: "Exotic", emoji: "🏁" },
  { id: 5, name: "2019 Land Rover Defender", miles: "22,100", price: "$58,900", bids: 15, time: "07:30:00", tag: "Reserve Met", category: "SUV", emoji: "🚙" },
  { id: 6, name: "2022 Rivian R1T Adventure", miles: "14,600", price: "$61,400", bids: 29, time: "03:55:20", tag: "No Reserve", category: "EV", emoji: "🔋" },
  { id: 7, name: "2021 Mercedes-AMG GT63", miles: "18,700", price: "$112,000", bids: 11, time: "09:10:00", tag: "Reserve Met", category: "Luxury", emoji: "🌟" },
  { id: 8, name: "2023 Chevrolet Corvette Z06", miles: "4,100", price: "$96,800", bids: 38, time: "00:42:15", tag: "No Reserve", category: "Sports", emoji: "🇺🇸" },
  { id: 9, name: "2020 Lamborghini Urus", miles: "12,500", price: "$215,000", bids: 6, time: "14:00:00", tag: "Reserve Met", category: "Exotic", emoji: "🐂" },
];

const categories = ["All", "Sports", "Exotic", "EV", "SUV", "Luxury"];

export default function ExplorePage() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = cars.filter((c) => {
    const matchCat = active === "All" || c.category === active;
    const matchSearch = c.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main className="bg-[#09090b] min-h-screen">
      {/* Header */}
      <div className="border-b border-white/5">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">Live & Upcoming</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-3">Explore Auctions</h1>
          <p className="text-white/40 text-sm max-w-md">Browse hundreds of inspected, verified vehicles. New auctions added daily.</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-10">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <input
            type="text"
            placeholder="Search make, model…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white/[0.04] border border-white/10 text-white text-sm rounded-xl px-4 py-3 placeholder:text-white/25 focus:outline-none focus:border-orange-500/40 transition-colors"
          />
          {/* Category pills */}
          <div className="flex items-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all duration-200 ${
                  active === cat
                    ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-[0_0_16px_rgba(249,115,22,0.35)]"
                    : "bg-white/[0.04] text-white/45 hover:text-white border border-white/8"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-xs text-white/30 uppercase tracking-widest mb-6">{filtered.length} auctions found</p>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((car) => (
            <div key={car.id} className="group rounded-2xl bg-white/[0.03] border border-white/8 hover:border-orange-500/30 overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(249,115,22,0.08)] flex flex-col">
              <div className="relative h-40 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center">
                <span className="text-6xl">{car.emoji}</span>
                <div className="absolute top-3 right-3 text-xs font-mono text-white/70 bg-black/50 px-2 py-1 rounded-full">{car.time}</div>
                <div className="absolute top-3 left-3 text-xs font-semibold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-1 rounded-full">{car.tag}</div>
                <div className="absolute bottom-3 right-3 text-xs font-semibold text-white/50 bg-black/40 px-2 py-1 rounded-full">{car.category}</div>
              </div>
              <div className="p-5 flex flex-col gap-3 flex-1">
                <div>
                  <h3 className="font-bold text-white leading-tight">{car.name}</h3>
                  <p className="text-xs text-white/35 mt-0.5">{car.miles} miles</p>
                </div>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wider">Current Bid</p>
                    <p className="text-xl font-extrabold text-white">{car.price}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-white/30 uppercase tracking-wider">Bids</p>
                    <p className="text-xl font-extrabold text-orange-400">{car.bids}</p>
                  </div>
                </div>
                <button className="w-full py-2.5 text-xs font-bold uppercase tracking-widest text-white border border-white/10 hover:bg-orange-500/10 hover:border-orange-500/30 rounded-xl transition-all duration-200">
                  Place Bid →
                </button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/25 text-sm">No auctions match your search.</div>
        )}
      </div>
    </main>
  );
}