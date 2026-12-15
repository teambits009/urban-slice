import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { orderMessage, whatsapp } from "@/lib/site";
import logo from "@/public/logo.jpeg";

type NavLink = { href: string; label: string };

export function LogoLink({ href, footer = false }: { href: string; footer?: boolean }) {
  return (
    <Link className={footer ? "brand-logo-link footer-logo-link" : "brand-logo-link"} href={href} aria-label="Urban Slice Cakes home">
      <Image
        className={footer ? "brand-logo footer-logo" : "brand-logo"}
        src={logo}
        alt="Urban Slice Cakes — Above the Best"
        sizes="136px"
        preload={!footer}
      />
    </Link>
  );
}

export function SiteHeader({
  name,
  home,
  links,
  mobileLinks = links,
}: {
  name: string;
  home: string;
  links: NavLink[];
  mobileLinks?: NavLink[];
}) {
  return (
    <header className="site-header">
      <LogoLink href={home} />
      <nav aria-label={`${name} navigation`} className="desktop-nav">
        {links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <a className="header-order" {...whatsapp(orderMessage)}>
        Order a cake <Icon name="arrow-up-right" size={15} />
      </a>
      <details className="mobile-menu">
        <summary aria-label={`${name} navigation`}>
          <Icon name="menu" size={21} />
          <span className="sr-only">Open {name.toLowerCase()} navigation</span>
        </summary>
        <nav className="mobile-menu-panel" aria-label={`Mobile ${name.toLowerCase()} navigation`}>
          {mobileLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
          <a className="mobile-menu-order" {...whatsapp(orderMessage)}>
            Order a cake <Icon name="arrow-up-right" size={15} />
          </a>
        </nav>
      </details>
    </header>
  );
}
