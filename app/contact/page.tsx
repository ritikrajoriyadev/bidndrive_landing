import ContactPage from "../components/Contactpage";

export default function ContactRoute() {
  return (
    <main className="bg-[#09090b] min-h-screen px-6 py-24 text-white">
      {ContactPage ? <ContactPage /> : (
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-white/60 mb-6">Send your query to BidNDrive support and we will get back to you within 24 hours.</p>
          <a href="mailto:support@bidndrive.example" className="inline-block px-6 py-3 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold">Email support@bidndrive.example</a>
        </div>
      )}
    </main>
  );
}
