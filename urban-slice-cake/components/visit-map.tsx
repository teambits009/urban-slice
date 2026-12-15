"use client";

import Image from "next/image";
import { useState } from "react";
import { preconnect } from "react-dom";
import { site } from "@/lib/site";
import streetMap from "@/public/map-south-b.svg";

const connect = () => {
  preconnect("https://www.google.com");
  preconnect("https://maps.gstatic.com");
};

/** A light street map that shows at once. Google's much heavier interactive map loads only when asked for. */
export function VisitMap() {
  const [interactive, setInteractive] = useState(false);

  if (interactive) {
    return (
      <iframe
        ref={(frame) => frame?.focus()}
        className="visit-map"
        src={site.mapEmbed}
        title="Map showing Zanzibar Road, South B, Nairobi"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    );
  }

  return (
    <div className="visit-map">
      <Image src={streetMap} alt="Street map of South B, Nairobi, centred on Zanzibar Road" />
      <span className="visit-pin" aria-hidden="true">
        <b>Zanzibar Road</b>
        <svg width="34" height="44" viewBox="0 0 34 44">
          <path d="M17 43C17 43 32 27 32 16.5A15 15 0 0 0 2 16.5C2 27 17 43 17 43Z" />
          <circle cx="17" cy="16.5" r="5.5" />
        </svg>
      </span>
      <button type="button" onClick={() => setInteractive(true)} onPointerEnter={connect} onFocus={connect}>
        <span>Explore on Google Maps</span>
      </button>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
        © OpenStreetMap contributors
      </a>
    </div>
  );
}
