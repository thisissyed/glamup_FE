import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#fcf9f7] text-[#261c1a] flex flex-col">
      <header className="border-b border-[#eadfd9] bg-[#fcf9f7]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-[#261c1a] sm:text-xl"
          >
            Glamup With Rumsha
          </Link>
          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-sm font-medium text-[#6b534d]"
          >
            <a href="#services" className="transition-colors hover:text-[#261c1a]">
              Services
            </a>
            <a href="#about" className="transition-colors hover:text-[#261c1a]">
              About
            </a>
            <a href="#contact" className="transition-colors hover:text-[#261c1a]">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center sm:py-32">
          <span className="mb-4 inline-block rounded-full border border-[#e3cec5] bg-[#f7ede8] px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-[#8a5146]">
            On-Location Makeup Artistry
          </span>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-[#261c1a] sm:text-5xl md:text-6xl">
            Timeless, radiant glam brought directly to you.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#6b534d] sm:text-lg">
            Glamup With Rumsha offers bespoke bridal, engagement, and occasion makeup artistry—crafted for effortless elegance in the comfort of your chosen location.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full bg-[#7c3f38] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#65312b]"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full border border-[#d9c4ba] bg-white px-7 py-3 text-sm font-medium text-[#261c1a] transition-colors hover:bg-[#f7ede8]"
            >
              Get in Touch
            </a>
          </div>
        </section>

        <section
          id="services"
          className="border-t border-[#eadfd9] bg-white px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-[#261c1a] sm:text-3xl">
                Signature Artistry
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6b534d] sm:text-base">
                Tailored looks designed to enhance your natural features and last gracefully through every celebration.
              </p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#eadfd9] bg-[#fcf9f7] p-6">
                <h3 className="text-base font-semibold text-[#261c1a]">
                  Bridal Glam
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b534d]">
                  Long-wear, camera-ready bridal artistry customized to your outfit, skin tone, and lighting.
                </p>
              </div>
              <div className="rounded-2xl border border-[#eadfd9] bg-[#fcf9f7] p-6">
                <h3 className="text-base font-semibold text-[#261c1a]">
                  Engagement &amp; Reception
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b534d]">
                  Soft luminous glam or statement evening looks tailored for milestone events.
                </p>
              </div>
              <div className="rounded-2xl border border-[#eadfd9] bg-[#fcf9f7] p-6">
                <h3 className="text-base font-semibold text-[#261c1a]">
                  Party &amp; Editorial
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6b534d]">
                  Polished, modern finishes for guests, shoots, and intimate celebrations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="border-t border-[#eadfd9] px-6 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight text-[#261c1a] sm:text-3xl">
              About Glamup With Rumsha
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#6b534d] sm:text-base">
              As an independent mobile makeup artist, Rumsha travels directly to your venue or home so your preparation remains calm, personal, and unhurried.
            </p>
          </div>
        </section>
      </main>

      <footer
        id="contact"
        className="border-t border-[#eadfd9] bg-white px-6 py-8 text-center text-sm text-[#6b534d]"
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="font-medium text-[#261c1a]">Glamup With Rumsha</p>
          <p>Online booking &amp; full portfolio experience launching soon.</p>
        </div>
      </footer>
    </div>
  );
}
