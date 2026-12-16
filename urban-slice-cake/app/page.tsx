import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { FlavourSection, OccasionGrid, OrderingSection, SignatureSection } from "@/components/cake-sections";
import { Icon } from "@/components/icons";
import { LogoLink, SiteHeader } from "@/components/site-header";
import { VisitMap } from "@/components/visit-map";
import { orderMessage, site, whatsapp } from "@/lib/site";
import contactCake from "@/public/contact-cake.webp";
import heroCake from "@/public/hero-cake.jpg";
import shopFront from "@/public/shop-front.jpg";
import team from "@/public/team.jpg";

const links = [
  { href: "/catalogue", label: "Our cakes" },
  { href: "#flavours", label: "Flavours" },
  { href: "#story", label: "Our story" },
  { href: "#visit", label: "Find us" },
  { href: "#contact", label: "Contact" },
];

const FEATURE_SIZES = "(max-width: 900px) 84vw, 40vw";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Bakery",
  name: site.name,
  email: site.email,
  telephone: site.phone,
  url: site.url,
  image: `${site.url}/hero-cake.jpg`,
  hasMap: site.map,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "South B, Zanzibar Road",
    addressLocality: "Nairobi",
    addressCountry: "KE",
  },
  sameAs: [site.facebook, site.instagram],
};

export default function Home() {
  return (
    <>
      <SiteHeader name="Site" home="#top" links={links} />
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        <main>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
          <section className="hero" id="top">
            <div className="hero-photo">
              <Image
                className="hero-image"
                src={heroCake}
                alt="Tall white cake with a milk chocolate drip, topped with red grapes, chocolate pieces and wafer rolls"
                fill
                placeholder="blur"
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
            <div className="hero-content">
              <p className="eyebrow light">HANDMADE IN NAIROBI · OPEN 24/7</p>
              <h1>
                CAKES{" "}
                <em>THE URBAN WAY</em>
              </h1>
              <p className="hero-copy">Thoughtful, beautiful bakes for all the moments worth gathering around.</p>
              <a className="button button-accent" {...whatsapp(orderMessage)}>
                Order on WhatsApp <Icon name="arrow-right" size={16} />
              </a>
              <a className="hero-explore" href="#occasions">
                EXPLORE THE COLLECTION <Icon name="arrow-right" size={14} />
              </a>
            </div>
          </section>

          <section className="occasion-feature section-wrap" id="story">
            <div className="feature-photo">
              <div className="feature-image-wrap">
                <Image
                  src={shopFront}
                  placeholder="blur"
                  alt="Two Urban Slice team members holding a cake outside the shop in South B"
                  fill
                  sizes={FEATURE_SIZES}
                />
              </div>
            </div>
            <div className="feature-copy">
              <h2>
                We have something for <em>every occasion.</em>
              </h2>
              <p>
                Treat yourself to delicious goods for every special occasion. Thoughtful flavours, beautiful finishes, and a
                little extra joy in every slice.
              </p>
              <Link className="text-link" href="/catalogue">
                View the cake catalogue <Icon name="arrow-up-right" size={16} />
              </Link>
            </div>
          </section>

          <section className="occasion-section" id="occasions">
            <div className="collection-heading">
              <h2>
                Our <em>cake collection.</em>
              </h2>
              <p>What are you celebrating? Tap an occasion to ask us about it on WhatsApp.</p>
            </div>
            <OccasionGrid />
          </section>

          <SignatureSection id="signature" titleId="signature-title" />

          <FlavourSection copy="Pick a favourite and ask us about it; we'll confirm what's available for your cake design." />

          <section className="occasion-feature team-feature section-wrap" aria-labelledby="team-title">
            <div className="feature-photo">
              <div className="feature-image-wrap">
                <Image
                  src={team}
                  placeholder="blur"
                  alt="Six members of the Urban Slice team in branded shirts inside the shop"
                  fill
                  sizes={FEATURE_SIZES}
                />
              </div>
            </div>
            <div className="feature-copy">
              <h2 id="team-title">Meet the people behind every slice.</h2>
              <p>
                Come and say hello at our shop on Zanzibar Road, South B, or send us a message and we&apos;ll help you plan your
                cake.
              </p>
              <Link className="text-link" href="/catalogue">
                Find your cake <Icon name="arrow-up-right" size={16} />
              </Link>
            </div>
          </section>

          <section className="quote-band">
            <p className="eyebrow light">A LITTLE NOTE FROM OUR KITCHEN</p>
            <p className="quote">
              “The best memories
              <br />
              always have <em>crumbs.</em>”
            </p>
            <span>— THE URBAN SLICE TEAM</span>
          </section>

          <OrderingSection />

          <section className="visit" id="visit" aria-labelledby="visit-title">
            <div className="visit-copy">
              <h2 id="visit-title">
                Find us in <em>South B.</em>
              </h2>
              <address>
                Urban Slice Cakes
                <br />
                Zanzibar Road, South B
                <br />
                Nairobi, Kenya
              </address>
              <p className="visit-hours">Open 24 hours, 7 days a week</p>
              <a className="button button-accent" href={site.map} target="_blank" rel="noopener noreferrer">
                Get directions <Icon name="arrow-up-right" size={16} />
              </a>
            </div>
            <VisitMap />
          </section>

          <section className="contact" id="contact" aria-labelledby="contact-title">
            <div className="contact-copy">
              <h2 id="contact-title">
                Tell us what you’re <em>celebrating.</em>
              </h2>
              <p>Send us the date, the number of guests and any ideas you have. We&apos;ll take it from there.</p>
              <a className="button button-accent button-wine" {...whatsapp(orderMessage)}>
                Order on WhatsApp <Icon name="arrow-right" size={16} />
              </a>
              <div className="contact-details">
                <a href={site.phoneHref}>{site.phone}</a>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </div>
            </div>
            <div className="contact-cake">
              <Image
                src={contactCake}
                alt="White cake with a chocolate drip, topped with grapes, chocolate hearts and wafer rolls"
                sizes="(max-width: 900px) 84vw, 44vw"
              />
            </div>
          </section>

          <footer className="site-footer">
            <LogoLink href="#top" footer />
            <span>2026 © URBAN SLICE CAKES</span>
            <div className="footer-socials">
              <a className="social-link footer-social" href={site.facebook} target="_blank" rel="noopener noreferrer">
                Facebook <Icon name="arrow-up-right" size={15} />
              </a>
              <a className="social-link footer-social" href={site.instagram} target="_blank" rel="noopener noreferrer">
                Instagram <Icon name="arrow-up-right" size={15} />
              </a>
            </div>
          </footer>
        </main>
      </ViewTransition>
    </>
  );
}
