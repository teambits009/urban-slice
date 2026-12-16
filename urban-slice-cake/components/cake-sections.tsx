import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { SwipeRow } from "@/components/swipe-row";
import { flavours, occasions, orderingFacts, signatures, whatsapp } from "@/lib/site";
import flavourCounter from "@/public/flavour-counter.jpg";

export function OccasionGrid() {
  return (
    <SwipeRow className="occasion-grid">
      {occasions.map((occasion) => (
        <a
          key={occasion.name}
          className={`occasion-card occasion-${occasion.tone}`}
          {...whatsapp(`Hello Urban Slice, I’d like ${occasion.request}. Could you share more details?`)}
        >
          <div className="occasion-card-copy">
            <h3>{occasion.name}</h3>
            <p>{occasion.copy}</p>
            <span className="occasion-card-action">
              {occasion.action} <Icon name="arrow-up-right" size={15} />
            </span>
          </div>
          <div className="occasion-image" data-cursor="Enquire">
            <Image src={occasion.image} alt={occasion.alt} sizes="(max-width: 760px) 90vw, (max-width: 1020px) 48vw, 42vw" />
          </div>
        </a>
      ))}
    </SwipeRow>
  );
}

export function SignatureSection({ id, titleId }: { id?: string; titleId: string }) {
  return (
    <section className="signature-section" id={id} aria-labelledby={titleId}>
      <div className="showcase">
        <div className="showcase-heading">
          <h2 id={titleId}>Meet our signature collections.</h2>
          <p>Distinctive designs with their own point of view, made to feel like yours.</p>
          <Link className="text-link" href="/catalogue#cakes">
            See more of our cakes <Icon name="arrow-up-right" size={16} />
          </Link>
        </div>
        {signatures.map((signature, i) => (
          <a
            key={signature.name}
            className={i === 0 ? "showcase-item showcase-lead" : "showcase-item"}
            {...whatsapp(
              `Hello Urban Slice, I’m interested in the ${signature.name} cake. Could you share more about the design and availability?`,
            )}
          >
            <div className="showcase-image" data-cursor="Enquire">
              <Image
                src={signature.image}
                placeholder="blur"
                alt={signature.alt}
                fill
                sizes={i === 0 ? "(max-width: 900px) 90vw, 46vw" : "(max-width: 900px) 42vw, 24vw"}
              />
            </div>
            <div className="showcase-copy">
              <h3>{signature.name}</h3>
              <p>{signature.copy}</p>
              <span className="showcase-action">
                Ask about this cake <Icon name="arrow-up-right" size={15} />
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function FlavourSection({ copy, className = "" }: { copy: string; className?: string }) {
  return (
    <section className={`flavour-section ${className}`.trim()} id="flavours">
      <div className="flavour-feature">
        <div className="flavour-photo">
          <Image
            src={flavourCounter}
            placeholder="blur"
            alt="Chocolate cake with a dark drip on the shop counter, with peach and chocolate cakes behind it"
            fill
            sizes="(max-width: 900px) 88vw, 42vw"
          />
        </div>
        <div>
          <div className="flavour-heading">
            <h2>Choose your flavour.</h2>
            <p>{copy}</p>
          </div>
          <ul className="flavour-list">
            {flavours.map((name) => (
              <li key={name}>
                <a
                  {...whatsapp(
                    `Hello Urban Slice, I’m interested in a ${name.toLowerCase()} cake. Could you confirm whether it’s available for my design?`,
                  )}
                >
                  {name} <Icon name="arrow-up-right" size={15} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function OrderingSection() {
  return (
    <section className="ordering-section" id="ordering" aria-labelledby="ordering-title">
      <div className="collection-heading">
        <h2 id="ordering-title">Before you order.</h2>
      </div>
      <dl className="ordering-list">
        {orderingFacts.map((fact) => (
          <div key={fact.title}>
            <dt>{fact.title}</dt>
            <dd>{fact.copy}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
