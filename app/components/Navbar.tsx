"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/explore", label: "Explore" },
    { href: "/about", label: "About" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 backdrop-blur-xl border-b
        ${scrolled
          ? "bg-black/90 border-orange-500/20 shadow-[0_4px_32px_rgba(0,0,0,0.4)]"
          : "bg-black/70 border-white/5"
        }`}
    >
      <div className="mx-auto max-w-6xl px-6 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-0.5">
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-br from-white via-white to-orange-400 bg-clip-text text-transparent">
            Bid
          </span>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-br from-orange-400 to-red-500 bg-clip-text text-transparent">
            N
          </span>
          <span className="font-extrabold text-2xl tracking-tight bg-gradient-to-br from-white via-white to-orange-400 bg-clip-text text-transparent">
            Drive
          </span>
          <span className="ml-1.5 w-2 h-2 rounded-full bg-gradient-to-br from-orange-400 to-red-500 shadow-[0_0_8px_rgba(249,115,22,0.9)] animate-pulse" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg transition-colors duration-200 group"
            >
              {link.label}
              <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] h-0.5 bg-gradient-to-r from-orange-400 to-red-500 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-2">
          <Link
            href="/login"
            className="px-4 py-2 text-sm font-medium text-white/60 hover:text-white rounded-lg transition-colors duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="px-5 py-2 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_20px_rgba(249,115,22,0.35)] hover:shadow-[0_0_28px_rgba(249,115,22,0.6)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
          >
            Start Bidding →
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden flex flex-col justify-center gap-[5px] p-1.5"
        >
          <span
            className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 origin-center ${
              isOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 ${
              isOpen ? "opacity-0 scale-x-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-white rounded transition-all duration-300 origin-center ${
              isOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 border-t border-white/5 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pt-3 pb-6 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 text-sm font-medium text-white/65 hover:text-white hover:bg-white/5 rounded-lg transition-all duration-200"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/register"
            onClick={() => setIsOpen(false)}
            className="mt-3 text-center py-3 text-sm font-bold uppercase tracking-widest text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-lg shadow-[0_0_20px_rgba(249,115,22,0.3)]"
          >
            Start Bidding →
          </Link>
        </div>
      </div>
    </header>
  );
}