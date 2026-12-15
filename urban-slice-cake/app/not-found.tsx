import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="catalogue-enquiry grid min-h-svh place-content-center">
      <p className="eyebrow light">PAGE NOT FOUND</p>
      <h1 className="quote">
        Nothing left but <em>crumbs.</em>
      </h1>
      <div className="catalogue-enquiry-actions">
        <Link className="button button-accent" href="/">
          Back to the homepage <Icon name="arrow-right" size={16} />
        </Link>
      </div>
    </main>
  );
}
