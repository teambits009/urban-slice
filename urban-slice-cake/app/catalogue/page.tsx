import type { Metadata, ResolvingMetadata } from "next";
import Image from "next/image";
import { ViewTransition } from "react";
import { CakeGallery } from "@/components/cake-gallery";
import { FlavourSection, OrderingSection } from "@/components/cake-sections";
import { Icon } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site, whatsapp } from "@/lib/site";
import cakeLineup from "@/public/cake-lineup.webp";

const description = "Explore handmade celebration cakes and flavours from Urban Slice Cakes in Nairobi.";

export async function generateMetadata(_props: PageProps<"/catalogue">, parent: ResolvingMetadata): Promise<Metadata> {
  const { openGraph } = await parent;

  return {
    title: "Cake Catalogue",
    description,
    openGraph: {
      title: "Cake Catalogue | Urban Slice Cakes",
      description,
      url: "/catalogue",
      type: "website",
      locale: "en_KE",
      siteName: site.name,
      // A page's own sharing details replace the layout's, so the homepage cake has to be passed on.
      images: openGraph?.images,
    },
  };
}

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
          <section className="catalogue-hero" aria-labelledby="catalogue-title">
            <div className="catalogue-hero-copy">
              <h1 id="catalogue-title">
                A cake for <em>every kind of moment.</em>
              </h1>
              <p>Handmade in Nairobi and finished with care, for the days you want to remember.</p>
              <a className="button button-accent button-wine" href="#cakes">
                Browse the cakes <Icon name="arrow-right" size={16} />
              </a>
            </div>
            <div className="catalogue-hero-image">
              <Image
                src={cakeLineup}
                alt="Six Urban Slice cakes lined up together: chocolate, cherry, grape, white and gold, chocolate shavings and peach"
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 760px) 170vw, (max-width: 1400px) 92vw, 1240px"
              />
            </div>
          </section>

          <section className="occasion-section catalogue-cakes" id="cakes">
            <div className="collection-heading">
              <h2>
                Find your <em>cake.</em>
              </h2>
              <p>See one you like? Tap it to ask us about it on WhatsApp. Want different colours, toppings or a message? Just say.</p>
            </div>
            <CakeGallery />
          </section>

          <FlavourSection
            className="catalogue-flavours"
            copy="Explore the flavours we love to bake. Ask us what works best for your cake design."
          />

          <OrderingSection />

          <section className="catalogue-enquiry" aria-labelledby="catalogue-enquiry-title">
            <h2 id="catalogue-enquiry-title">
              Have a cake in <em>mind?</em>
            </h2>
            <p>Tell us what you&apos;re celebrating and we&apos;ll help you find the right cake and flavour.</p>
            <div className="catalogue-enquiry-actions">
              <a
                className="button button-accent button-wine"
                {...whatsapp("Hello Urban Slice, I have a cake idea I would love to discuss.")}
              >
                Start on WhatsApp <Icon name="arrow-right" size={16} />
              </a>
              <a className="catalogue-phone-link" href={site.phoneHref}>
                Call {site.phone} <Icon name="arrow-up-right" size={15} />
              </a>
            </div>
          </section>

          <SiteFooter />
        </main>
      </ViewTransition>
    </>
  );
}
