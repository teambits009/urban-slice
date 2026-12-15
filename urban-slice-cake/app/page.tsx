import Image from "next/image";
import { CakeBuilder, HeroCake, OccasionList, OrderProvider, SignatureDesigns } from "@/components/order";
import { getCakePhotos } from "@/lib/photos";
import { site } from "@/lib/site";
import logo from "@/public/logo.png";

const links = [
  { href: "#occasions", label: "Occasions" },
  { href: "#signature", label: "Signature cakes" },
  { href: "#contact", label: "Contact" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  sameAs: [site.instagram, site.facebook],
};

function Drip({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden className={`drip ${className}`}>
      <path
        fill="currentColor"
        d="M0,0 H1440 V34 a26,26 0 0 1 -52,0 V26 a24,20 0 0 0 -48,0 V82 a28,28 0 0 1 -56,0 V30 a30,22 0 0 0 -60,0 V48 a25,25 0 0 1 -50,0 V28 a34,20 0 0 0 -68,0 V92 a27,27 0 0 1 -54,0 V32 a28,22 0 0 0 -56,0 V58 a26,26 0 0 1 -52,0 V26 a36,20 0 0 0 -72,0 V44 a24,24 0 0 1 -48,0 V28 a28,20 0 0 0 -56,0 V76 a28,28 0 0 1 -56,0 V30 a34,22 0 0 0 -68,0 V50 a25,25 0 0 1 -50,0 V26 a30,20 0 0 0 -60,0 V90 a27,27 0 0 1 -54,0 V30 a32,22 0 0 0 -64,0 V54 a26,26 0 0 1 -52,0 V28 a30,20 0 0 0 -60,0 V70 a28,28 0 0 1 -56,0 V28 a32,20 0 0 0 -64,0 V46 a24,24 0 0 1 -48,0 V26 a32,20 0 0 0 -64,0 V56 a24,24 0 0 1 -48,0 V30 a24,20 0 0 0 -24,-18 V0 Z"
      />
    </svg>
  );
}

export default function Home() {
  const photos = getCakePhotos();

  return (
    <OrderProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header id="top" className="bg-cocoa text-white">
        <div className="wrap flex items-center justify-between gap-6 py-3">
          <a href="#top" className="shrink-0">
            <Image src={logo} alt="Urban Slice Cakes, above the best" preload sizes="140px" className="h-auto w-28 sm:w-35" />
          </a>
          <nav aria-label="Main" className="hidden gap-8 font-bold md:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#order" className="button bg-yellow text-cocoa">
            Build your cake
          </a>
        </div>
      </header>

      <main id="main">
        <section className="relative overflow-hidden bg-pink">
          <Drip className="text-cocoa" />
          <div className="wrap grid items-center gap-10 pt-28 pb-16 lg:grid-cols-[1fr_1.1fr] lg:pb-24">
            <div>
              <h1 className="font-display text-[clamp(3.4rem,8.2vw,6rem)] leading-[0.92]">Cakes, the urban way.</h1>
              <p className="mt-6 max-w-[38ch] text-xl leading-relaxed font-medium">
                Handmade in Nairobi for birthdays, weddings and all the moments worth gathering around. Pick a flavour and
                watch it get iced.
              </p>
              <a href="#order" className="button mt-8 bg-cocoa text-xl text-white">
                Build your cake
              </a>
            </div>
            <HeroCake />
          </div>
        </section>

        <section id="occasions" className="bg-cocoa py-20 text-white md:py-28">
          <div className="wrap">
            <h2 className="heading text-yellow">What are we celebrating?</h2>
            <OccasionList />
          </div>
        </section>

        <section id="signature" className="bg-white py-20 md:py-32">
          <div className="wrap">
            <h2 className="heading max-w-[14ch]">Three cakes that steal the party.</h2>
            <SignatureDesigns />
          </div>
        </section>

        {photos.length > 0 ? (
          <section id="gallery" className="bg-white pb-20 md:pb-32">
            <div className="wrap">
              <h2 className="heading">Fresh from our kitchen.</h2>
              <ul className="mt-12 columns-2 gap-4 lg:columns-3">
                {photos.map((photo, i) => (
                  <li
                    key={photo.src}
                    className={`relative mb-4 break-inside-avoid overflow-hidden rounded-2xl ${i % 3 === 1 ? "aspect-square" : "aspect-4/5"}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 1024px) 440px, 50vw"
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <section id="order" className="relative overflow-x-clip bg-yellow pt-36 pb-20 md:pb-32">
          <Drip className="text-white" />
          <div className="wrap">
            <h2 className="heading">Build your cake.</h2>
            <CakeBuilder />
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-cocoa py-20 text-white">
        <div className="wrap grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-display text-[clamp(2.5rem,6vw,4.75rem)] leading-none text-balance text-pink">
              The best memories always have crumbs.
            </p>
            <Image src={logo} alt="" sizes="220px" className="mt-10 h-auto w-55" />
          </div>
          <address className="grid content-start gap-8 text-lg not-italic">
            <div>
              <h2 className="font-display text-2xl text-yellow">Find us</h2>
              <p className="mt-2">
                {site.street}
                <br />
                {site.city}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-yellow">Talk to us</h2>
              <p className="mt-2 flex flex-col items-start gap-2">
                <a href={site.phoneHref} className="text-link">
                  {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="text-link break-all">
                  {site.email}
                </a>
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl text-yellow">Follow along</h2>
              <p className="mt-2 flex gap-6">
                <a href={site.instagram} className="text-link">
                  Instagram
                </a>
                <a href={site.facebook} className="text-link">
                  Facebook
                </a>
              </p>
            </div>
            <p className="text-base">© 2026 {site.name}</p>
          </address>
        </div>
      </footer>
    </OrderProvider>
  );
}
