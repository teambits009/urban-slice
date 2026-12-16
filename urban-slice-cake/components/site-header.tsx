import Image from "next/image";
import Link from "next/link";
import { DesktopNav, HeaderShell, MobileMenu, type NavLink } from "@/components/header-nav";
import { Icon } from "@/components/icons";
import { OrderBar } from "@/components/order-bar";
import { Reveal } from "@/components/reveal";
import { orderMessage, whatsapp } from "@/lib/site";
import logo from "@/public/logo.jpeg";

function LogoLink({ href }: { href: string }) {
  return (
    <Link className="brand-logo-link" href={href} aria-label="Urban Slice Cakes home">
      <Image
        className="brand-logo"
        src={logo}
        alt="Urban Slice Cakes — Above the Best"
        sizes="136px"
        loading="eager"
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
    <>
      <HeaderShell>
        <LogoLink href={home} />
        <DesktopNav label={`${name} navigation`} links={links} />
        <a className="header-order" {...whatsapp(orderMessage)}>
          Order a cake <Icon name="arrow-up-right" size={15} />
        </a>
        <MobileMenu name={name} links={mobileLinks}>
          <a className="mobile-menu-order" {...whatsapp(orderMessage)}>
            Order a cake <Icon name="arrow-up-right" size={15} />
          </a>
        </MobileMenu>
      </HeaderShell>
      <OrderBar />
      <Reveal />
    </>
  );
}
