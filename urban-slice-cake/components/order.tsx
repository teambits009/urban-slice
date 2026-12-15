"use client";

import { createContext, useContext, useState, type ReactNode, type SubmitEvent } from "react";
import { Cake } from "@/components/cake";
import { SignatureArt } from "@/components/signature-art";
import {
  designs,
  flavours,
  occasions,
  site,
  whatsappLink,
  type DesignId,
  type Flavour,
  type OccasionId,
} from "@/lib/site";

type Order = {
  flavour: Flavour;
  occasion: OccasionId;
  design: DesignId | "";
  setFlavour: (flavour: Flavour) => void;
  setOccasion: (occasion: OccasionId) => void;
  setDesign: (design: DesignId | "") => void;
};

const OrderContext = createContext<Order | null>(null);

function useOrder() {
  const order = useContext(OrderContext);
  if (!order) throw new Error("useOrder must be used inside OrderProvider");
  return order;
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [flavour, setFlavour] = useState(flavours[0]);
  const [occasion, setOccasion] = useState<OccasionId>("birthday");
  const [design, setDesign] = useState<DesignId | "">("");
  return (
    <OrderContext value={{ flavour, occasion, design, setFlavour, setOccasion, setDesign }}>{children}</OrderContext>
  );
}

function FlavourPicker({ name, className = "" }: { name: string; className?: string }) {
  const { flavour, setFlavour } = useOrder();
  return (
    <fieldset className={className}>
      <legend className="mb-3 font-bold">Pick a flavour</legend>
      <div className="flex flex-wrap gap-2">
        {flavours.map((option) => (
          <label key={option.id} className="chip">
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === flavour.id}
              onChange={() => setFlavour(option)}
              className="sr-only"
            />
            <span
              aria-hidden
              className="size-5 rounded-full border-2 border-cocoa"
              style={{ background: `linear-gradient(${option.icing} 50%, ${option.sponge} 50%)` }}
            />
            {option.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function HeroCake() {
  const { flavour } = useOrder();
  return (
    <div>
      <Cake flavour={flavour} className="mx-auto w-full max-w-[min(34rem,54svh)]" />
      <FlavourPicker name="hero-flavour" className="mx-auto mt-6 max-w-xl" />
    </div>
  );
}

export function OccasionList() {
  const { setOccasion } = useOrder();
  return (
    <ul className="mt-12 border-t-2 border-orange">
      {occasions.map((occasion) => (
        <li key={occasion.id} className="border-b-2 border-orange">
          <a href="#order" onClick={() => setOccasion(occasion.id)} className="occasion-row">
            <span className="font-display text-[clamp(2.25rem,6.5vw,5rem)] leading-none">{occasion.name}</span>
            <span className="max-w-[36ch] text-lg text-balance md:text-right">{occasion.note}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

const panelStyles: Record<DesignId, string> = {
  botanical: "bg-lime text-cocoa lg:row-span-2 lg:flex-col",
  midnight: "bg-cocoa text-white",
  sculpted: "bg-orange text-cocoa",
};

export function SignatureDesigns() {
  const { setDesign } = useOrder();
  return (
    <div className="mt-12 grid gap-4 lg:grid-cols-[5fr_7fr]">
      {designs.map((design) => (
        <article
          key={design.id}
          className={`flex flex-col items-center gap-6 rounded-3xl p-6 sm:flex-row sm:p-10 ${panelStyles[design.id]}`}
        >
          <SignatureArt
            id={design.id}
            className={design.id === "botanical" ? "w-56 shrink-0 lg:w-full lg:max-w-md lg:flex-1" : "w-56 shrink-0"}
          />
          <div className="w-full">
            <h3 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] leading-none">{design.name}</h3>
            <p className="mt-3 max-w-[42ch] text-lg">{design.note}</p>
            <a
              href="#order"
              onClick={() => setDesign(design.id)}
              className={`button mt-6 ${design.id === "midnight" ? "bg-yellow text-cocoa" : "bg-cocoa text-white"}`}
            >
              Start with {design.name}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

export function CakeBuilder() {
  const { flavour, occasion, design, setOccasion, setDesign } = useOrder();
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState("");
  const [dateError, setDateError] = useState("");

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (date && date < today()) {
      setDateError("That date has passed. Pick today or later.");
      document.getElementById("order-date")?.focus();
      return;
    }
    const occasionLabel = occasions.find((item) => item.id === occasion)?.label;
    const designName = designs.find((item) => item.id === design)?.name;
    const day = date
      ? new Date(`${date}T12:00:00`).toLocaleDateString("en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Not decided yet";
    const lines = [
      "Hello Urban Slice! I'd like to order a cake.",
      "",
      `Occasion: ${occasionLabel}`,
      `Flavour: ${flavour.name}`,
      designName ? `Design: ${designName}` : null,
      message.trim() ? `Message on the cake: ${message.trim()}` : null,
      `Date needed: ${day}`,
      guests ? `Guests: ${guests}` : null,
      "",
      "Could you confirm availability and price?",
    ].filter((line) => line !== null);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
  }

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="lg:sticky lg:top-8 lg:self-start">
        <Cake flavour={flavour} message={message} ground="#ff5a8c" className="mx-auto w-full max-w-xl" />
        <p className="mt-4 text-center text-lg" aria-live="polite">
          <strong>{flavour.name}.</strong> {flavour.note}
        </p>
      </div>

      <form onSubmit={submit} noValidate className="grid content-start gap-8">
        <FlavourPicker name="order-flavour" />

        <fieldset>
          <legend className="mb-3 font-bold">What’s the occasion?</legend>
          <div className="flex flex-wrap gap-2">
            {occasions.map((option) => (
              <label key={option.id} className="chip">
                <input
                  type="radio"
                  name="occasion"
                  value={option.id}
                  checked={option.id === occasion}
                  onChange={() => setOccasion(option.id)}
                  className="sr-only"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2">
          <label className="field sm:col-span-2">
            Message on the cake (optional)
            <input
              type="text"
              maxLength={24}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Happy 30th, Wanjiku!"
              autoComplete="off"
            />
          </label>
          <label className="field sm:col-span-2">
            Design
            <select value={design} onChange={(event) => setDesign(event.target.value as DesignId | "")}>
              <option value="">I’ll describe it on WhatsApp</option>
              {designs.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.name}
                </option>
              ))}
            </select>
          </label>
          <div>
            <label className="field">
              Date needed (optional)
              <input
                id="order-date"
                type="date"
                value={date}
                onFocus={(event) => {
                  event.currentTarget.min = today();
                }}
                onChange={(event) => {
                  setDate(event.target.value);
                  setDateError("");
                }}
                aria-invalid={dateError ? true : undefined}
                aria-describedby="date-error"
              />
            </label>
            <p id="date-error" role="alert" className="mt-2 font-bold text-[#8c0018] empty:hidden">
              {dateError}
            </p>
          </div>
          <label className="field">
            Guests (optional)
            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              value={guests}
              onChange={(event) => setGuests(event.target.value.replace(/\D/g, "").replace(/^0+/, ""))}
              placeholder="20"
              autoComplete="off"
            />
          </label>
        </div>

        <div>
          <button type="submit" className="button w-full bg-cocoa text-xl text-white sm:w-auto">
            Send my cake on WhatsApp
          </button>
          <p className="mt-4 max-w-[52ch]">
            This opens WhatsApp with your choices written out. We’ll confirm size, price and availability there. Prefer to
            talk?{" "}
            <a href={site.phoneHref} className="text-link whitespace-nowrap">
              Call {site.phone}
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
