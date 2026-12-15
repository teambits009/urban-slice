import Image from "next/image";
import { Icon } from "@/components/icons";
import { flavours, occasions, orderingFacts, signatures, whatsapp } from "@/lib/site";

const CARD_SIZES = "(max-width: 760px) 86vw, (max-width: 1020px) 44vw, 30vw";
const pad = (value: number) => String(value).padStart(2, "0");

function Card({
  className = "occasion-card",
  label,
  message,
  image,
  alt,
  number,
  name,
  copy,
  action,
}: {
  className?: string;
  label?: string;
  message: string;
  image: string;
  alt: string;
  number: string;
  name: string;
  copy: string;
  action: string;
}) {
  return (
    <a className={className} aria-label={label} {...whatsapp(message)}>
      <div className="occasion-image" data-cursor="Enquire">
        <Image src={image} alt={alt} fill sizes={CARD_SIZES} />
      </div>
      <div className="occasion-card-copy">
        <span className="occasion-number">{number}</span>
        <h3>{name}</h3>
        <p>{copy}</p>
        <span className="occasion-card-action">
          {action} <Icon name="arrow-up-right" size={15} />
        </span>
      </div>
    </a>
  );
}

export function OccasionGrid({ catalogue = false }: { catalogue?: boolean }) {
  return (
    <div className="occasion-grid">
      {occasions.map((occasion, i) => (
        <Card
          key={occasion.name}
          label={catalogue ? occasion.label : undefined}
          message={`Hello Urban Slice, I’d like ${occasion.request}. Could you share more details?`}
          image={occasion.image}
          alt={occasion.alt}
          number={`${pad(i + 1)} / ${pad(occasions.length)}`}
          name={occasion.name}
          copy={occasion.copy}
          action="MAKE AN ENQUIRY"
        />
      ))}
    </div>
  );
}

export function SignatureSection({ id, titleId, className = "" }: { id?: string; titleId: string; className?: string }) {
  return (
    <section className={`occasion-section signature-section ${className}`.trim()} id={id} aria-labelledby={titleId}>
      <div className="collection-heading">
        <p className="eyebrow">A LITTLE MORE UNEXPECTED</p>
        <h2 id={titleId}>
          Meet our <em>signature collections.</em>
        </h2>
        <p>Distinctive designs with their own point of view, made to feel like yours.</p>
      </div>
      <div className="occasion-grid">
        {signatures.map((signature, i) => (
          <Card
            key={signature.name}
            className="occasion-card signature-card"
            message={`Hello Urban Slice, I’m interested in the ${signature.name} cake. Could you share more about the design and availability?`}
            image={signature.image}
            alt={signature.alt}
            number={`SIGNATURE Nº ${pad(i + 1)}`}
            name={signature.name}
            copy={signature.copy}
            action="ENQUIRE ABOUT THIS DESIGN"
          />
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
            src="/flavour-detail.jpg"
            alt="Close-up of a blue cream cake topped with grapes, strawberries, chocolate and wafer rolls"
            fill
            sizes="(max-width: 900px) 88vw, 42vw"
          />
        </div>
        <div>
          <div className="flavour-heading">
            <p className="eyebrow light">A LITTLE SOMETHING TO SAVOUR</p>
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
