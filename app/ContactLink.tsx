"use client";

import type { ReactNode } from "react";
import { trackEvent } from "./tracking";

/** Enlace de contacto (WhatsApp, teléfono o correo) que registra el evento "Contact" en Meta. */
export function ContactLink({ href, channel, className, children, label }: {
  href: string;
  channel: "whatsapp" | "phone" | "email" | "form";
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      className={className}
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={() => { if (channel !== "form") trackEvent("Contact", { content_name: channel }); }}
    >
      {children}
    </a>
  );
}
