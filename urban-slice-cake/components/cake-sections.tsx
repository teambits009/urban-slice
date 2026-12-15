import Image from "next/image";
import { Icon } from "@/components/icons";
import { flavours, occasions, orderingFacts, signatures, whatsapp } from "@/lib/site";
import flavourDetail from "@/public/flavour-detail.jpg";

/** `swipe` turns the tiles into a sideways carousel on phones. */
export function OccasionGrid({ swipe = false }: { swipe?: boolean }) {
  return (
    <div className={swipe ? "occasion-grid occasion-swipe" : "occasion-grid"}>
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
    </div>
  );
}

export function SignatureSection({ id, titleId }: { id?: string; titleId: string }) {
  return (
    <section className="signature-section" id={id} aria-labelledby={titleId}>
      <div className="showcase">
        <div className="showcase-heading">
          <h2 id={titleId}>
            Meet our <em>signature collections.</em>
          </h2>
          <p>Distinctive designs with their own point of view, made to feel like yours.</p>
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
            src={flavourDetail}
            placeholder="blur"
            alt="Close-up of a blue cream cake topped with grapes, strawberries, chocolate and wafer rolls"
            fill
            sizes="(max-width: 900px) 88vw, 42vw"
          />
        </div>
        <div>
          <div className="flavour-heading">
            <h2>
              Choose your <em>flavour.</em>
            </h2>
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
        <h2 id="ordering-title">
          Before you <em>order.</em>
        </h2>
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
