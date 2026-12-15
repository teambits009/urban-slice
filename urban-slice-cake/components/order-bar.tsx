"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icons";
import { orderMessage, whatsapp } from "@/lib/site";

/** Phone and tablet order button. It steps aside whenever the page is already showing one. */
export function OrderBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showing = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) showing.add(target);
        else showing.delete(target);
      }
      setVisible(showing.size === 0);
    });
    document
      .querySelectorAll(".hero, main .button-accent, .contact, .catalogue-enquiry, .site-footer")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <a className="order-bar" data-visible={visible} inert={!visible} {...whatsapp(orderMessage)}>
      Order a cake <Icon name="arrow-up-right" size={16} />
    </a>
  );
}
