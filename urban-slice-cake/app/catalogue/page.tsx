import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { FlavourSection, OccasionGrid, OrderingSection, SignatureSection } from "@/components/cake-sections";
import { Icon } from "@/components/icons";
import { LogoLink, SiteHeader } from "@/components/site-header";
import { site, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cake Catalogue",
  description: "Explore handmade celebration cakes and flavours from Urban Slice Cakes in Nairobi.",
};

const links = [
  { href: "#cakes", label: "Cakes" },
  { href: "#flavours", label: "Flavours" },
  { href: "/#story", label: "Our story" },
];

export default function Catalogue() {
  return (
    <>
      <SiteHeader
        name="Catalogue"
        home="/"
        links={links}
        mobileLinks={[...links, { href: "/#contact", label: "Contact" }]}
      />
      <ViewTransition enter="page-enter" exit="page-exit" default="none">
        <main className="catalogue-page">
          <section className="catalogue-hero section-wrap" aria-labelledby="catalogue-title">
            <div className="catalogue-hero-copy">
              <p className="eyebrow">THE URBAN SLICE CAKE CATALOGUE</p>
              <h1 id="catalogue-title">
                A cake for
                <br />
                <em>every kind of moment.</em>
              </h1>
              <p>Handmade in Nairobi and finished with care, our cakes are made for the days you want to remember.</p>
              <div className="catalogue-hero-actions">
                <a className="button button-accent" href="#cakes">
                  Browse the cakes <Icon name="arrow-right" size={16} />
                </a>
                <span className="catalogue-hero-note">MADE WITH CARE IN NAIROBI</span>
              </div>
            </div>
            <div className="catalogue-hero-image">
              <Image
                src="/cake-counter.jpg"
                alt="Chocolate and peach cakes lined up on the Urban Slice counter"
                fill
                preload
                sizes="(max-width: 900px) 110vw, 50vw"
              />
            </div>
          </section>

          <section className="occasion-section catalogue-cakes" id="cakes">
            <div className="collection-heading">
              <p className="eyebrow">MADE TO MAKE THE MOMENT</p>
              <h2>
                Find your <em>cake.</em>
              </h2>
              <p>Choose an occasion to start planning a cake that feels like yours. Ask us about sizing and availability.</p>
            </div>
            <OccasionGrid catalogue />
          </section>

          <SignatureSection titleId="catalogue-signature-title" className="catalogue-signatures" />

          <FlavourSection
            className="catalogue-flavours"
            copy="Explore the flavours we love to bake. Ask us what works best for your cake design."
          />

          <OrderingSection />

          <section className="catalogue-enquiry" aria-labelledby="catalogue-enquiry-title">
            <p className="eyebrow light">MADE JUST FOR YOU</p>
            <h2 id="catalogue-enquiry-title">
              Have a cake in <em>mind?</em>
            </h2>
            <p>Tell us what you&apos;re celebrating and we&apos;ll help you find the right cake and flavour.</p>
            <div className="catalogue-enquiry-actions">
              <a
                className="button button-accent"
                {...whatsapp("Hello Urban Slice, I have a cake idea I would love to discuss.")}
              >
                Start on WhatsApp <Icon name="arrow-right" size={16} />
              </a>
              <a className="catalogue-phone-link" href={site.phoneHref}>
                Call {site.phone} <Icon name="arrow-up-right" size={15} />
              </a>
            </div>
          </section>

          <footer className="site-footer catalogue-footer">
            <LogoLink href="/" footer />
            <span>2026 © URBAN SLICE CAKES</span>
            <Link className="catalogue-footer-contact" href="/#contact">
              Contact us <Icon name="arrow-up-right" size={14} />
            </Link>
          </footer>
        </main>
      </ViewTransition>
    </>
  );
}
