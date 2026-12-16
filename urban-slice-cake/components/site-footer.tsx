import Link from "next/link";
import { Icon } from "@/components/icons";
import { orderMessage, site, whatsapp } from "@/lib/site";

const external = { target: "_blank", rel: "noopener noreferrer" };

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-columns">
        <div>
          <h2>Visit</h2>
          <a href={site.map} {...external}>
            Zanzibar Road, South B, Nairobi
          </a>
          <p>Open 24 hours, 7 days a week</p>
        </div>
        <div>
          <h2>Order</h2>
          <a {...whatsapp(orderMessage)}>
            WhatsApp us <Icon name="arrow-up-right" size={15} />
          </a>
          <a href={site.phoneHref}>{site.phone}</a>
        </div>
        <div>
          <h2>Explore</h2>
          <Link href="/catalogue">Cake catalogue</Link>
          <Link href="/#flavours">Flavours</Link>
        </div>
        <div>
          <h2>Follow</h2>
          <a href={site.instagram} {...external}>
            Instagram <Icon name="arrow-up-right" size={15} />
          </a>
          <a href={site.facebook} {...external}>
            Facebook <Icon name="arrow-up-right" size={15} />
          </a>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">
        Urban Slice
      </p>
      <p className="footer-note">2026 © Urban Slice Cakes</p>
    </footer>
  );
}
