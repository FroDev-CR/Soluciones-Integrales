"use client";

import { useState, type FormEvent } from "react";
import { contact, whatsappLink } from "./data/contact";
import { services } from "./data/services";
import { trackEvent } from "./tracking";

/**
 * Formulario de cotización. Arma el mensaje y lo abre en WhatsApp (o en el
 * correo, si no hay WhatsApp configurado). No necesita servidor.
 */
export function QuoteForm() {
  const [status, setStatus] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? "").trim();
    const serviceTitle = field("service") || "Necesito orientación";
    const serviceId = services.find((service) => service.title === serviceTitle)?.id;

    const lines = [
      `Hola, soy ${field("name")}. Quiero cotizar: ${serviceTitle}.`,
      field("location") && `Ubicación: ${field("location")}.`,
      field("message") && `Detalle: ${field("message")}`,
      `Mi teléfono: ${field("phone")}`,
    ].filter(Boolean);
    const message = lines.join("\n");

    const whatsapp = whatsappLink(message, serviceId);
    const target = whatsapp
      ?? (contact.email
        ? `mailto:${contact.email}?subject=${encodeURIComponent(`Cotización: ${serviceTitle}`)}&body=${encodeURIComponent(message)}`
        : null);

    if (!target) {
      setStatus("Por ahora no tenemos un canal de contacto configurado. Intente de nuevo más tarde.");
      return;
    }

    trackEvent("Lead", { content_name: serviceTitle, content_category: whatsapp ? "whatsapp" : "email" });
    setStatus(whatsapp ? "Abrimos WhatsApp con su mensaje listo. Solo tiene que enviarlo." : "Abrimos su correo con el mensaje listo. Solo tiene que enviarlo.");
    if (whatsapp) window.open(whatsapp, "_blank", "noopener,noreferrer");
    else window.location.href = target;
  }

  return (
    <form className="quote-form" onSubmit={handleSubmit}>
      <label>
        Nombre
        <input name="name" autoComplete="name" placeholder="¿Cómo le llamamos?" required />
      </label>
      <label>
        Teléfono
        <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Número de contacto" required />
      </label>
      <label>
        Servicio
        <select name="service" id="quote-service" defaultValue="" required>
          <option value="" disabled>Seleccione un área</option>
          {services.map((service) => <option key={service.title}>{service.title}</option>)}
          <option>Necesito orientación</option>
        </select>
      </label>
      <label>
        Ubicación
        <input name="location" autoComplete="address-level2" placeholder="Cantón o distrito" />
      </label>
      <label className="full-field">
        Cuéntenos qué necesita
        <textarea name="message" rows={4} placeholder="Problema, tipo de proyecto, medidas aproximadas..." />
      </label>
      <button className="form-button" type="submit">
        {contact.whatsapp ? "Enviar por WhatsApp" : "Solicitar contacto"} <span aria-hidden="true">↗</span>
      </button>
      {status ? (
        <p className="form-status" role="status">{status}</p>
      ) : (
        <p className="form-disclaimer">Al enviar acepta que le contactemos para coordinar su solicitud.</p>
      )}
    </form>
  );
}
