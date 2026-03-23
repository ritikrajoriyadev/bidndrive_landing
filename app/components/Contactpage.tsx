import React from "react";

export default function ContactPage() {
  return (
    <section className="bg-[#09090b] min-h-screen text-white flex items-center justify-center px-6 py-24">
      <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-3xl font-extrabold mb-4">Contact BidNDrive</h1>
        <p className="text-sm text-white/60 mb-6">
          Have questions? Reach out and we&apos;ll get back to you within 24 hours.
        </p>
        <form className="grid gap-4">
          <input type="text" placeholder="Your name" className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-orange-400" />
          <input type="email" placeholder="Your email" className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-orange-400" />
          <textarea placeholder="How can we help?" rows={5} className="w-full rounded-lg border border-white/10 bg-transparent px-4 py-3 outline-none focus:border-orange-400" />
          <button type="submit" className="w-full rounded-lg bg-gradient-to-r from-orange-500 to-red-500 px-4 py-3 font-semibold">Send Message</button>
        </form>
      </div>
    </section>
  );
}