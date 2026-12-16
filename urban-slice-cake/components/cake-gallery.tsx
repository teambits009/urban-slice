import Image from "next/image";
import { Icon } from "@/components/icons";
import { gallery, galleryStyles } from "@/lib/gallery";
import { occasions, whatsapp } from "@/lib/site";

/** The style buttons are radio inputs; globals.css hides the cakes that don't match the checked one. */
export function CakeGallery() {
  return (
    <div className="gallery">
      <fieldset className="gallery-filter">
        <legend className="sr-only">Show cakes by style</legend>
        {galleryStyles.map((style, i) => (
          <label key={style.value}>
            <input type="radio" name="cake-style" value={style.value} defaultChecked={i === 0} />
            <span>{style.label}</span>
          </label>
        ))}
      </fieldset>
      <ul className="gallery-wall">
        {gallery.map((cake) => (
          <li key={cake.name} data-styles={cake.styles.join(" ")}>
            <a
              {...whatsapp(
                `Hello Urban Slice, I saw the ${cake.name} cake on your website and I’d like one like it. Could you share more details?`,
              )}
            >
              <div className="gallery-photo" data-cursor="Enquire">
                <Image
                  src={cake.image}
                  alt={cake.alt}
                  placeholder="blur"
                  sizes="(max-width: 760px) 44vw, (max-width: 1320px) 29vw, 420px"
                />
              </div>
              <h3>{cake.name}</h3>
              <span className="gallery-action">
                Ask about this cake <Icon name="arrow-up-right" size={15} />
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="gallery-occasions">
        <h3>Planning something special?</h3>
        <ul>
          {occasions.map((occasion) => (
            <li key={occasion.name}>
              <a {...whatsapp(`Hello Urban Slice, I’d like ${occasion.request}. Could you share more details?`)}>
                {occasion.name} <Icon name="arrow-up-right" size={15} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
