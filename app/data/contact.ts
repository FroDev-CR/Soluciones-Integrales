/**
 * Datos de contacto y marketing del negocio. ÚNICO lugar donde se editan.
 *
 * Los campos vacíos ("") se ocultan automáticamente en la web, así que se puede
 * publicar aunque falte alguno. Antes de publicar, complete al menos `whatsapp`.
 */
export const contact = {
  businessName: "Soluciones Integrales",
  siteUrl: "https://soluciones-six.vercel.app",

  // TODO: WhatsApp general, en formato internacional sin "+", espacios ni guiones.
  // Ejemplo: "50688887777". Si queda vacío, los botones llevan al formulario.
  whatsapp: "89476316",

  // TODO (opcional): un WhatsApp distinto por servicio. Si un servicio no tiene
  // número propio, se usa el general. Claves: gas, agua, fontaneria, jardineria, obra.
  whatsappByService: {} as Partial<Record<string, string>>,

  // TODO: teléfono tal como se muestra. Ejemplo: "+506 8888-7777".
  phone: "+506 8947-6316",

  // TODO: correo de contacto. Ejemplo: "info@solucionesintegrales.cr".
  email: "",

  // TODO: zonas donde trabajan. Ejemplo: ["San José", "Heredia", "Alajuela"].
  zones: ["San José", "Cartago"] as string[],

  // Texto que acompaña a las zonas en la web (vacío = no se muestra).
  zonesNote: "y donde haga falta llegar",

  // TODO: horario de atención. Ejemplo: "Lunes a sábado, 7:00 a. m. a 5:00 p. m."
  hours: "",

  // TODO: enlaces completos a las redes sociales (dejar "" si no hay).
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },

  // TODO: ID del Meta Pixel (Administrador de eventos de Meta > Orígenes de datos).
  // Es un número de ~15 dígitos. Vacío = el pixel no se carga.
  metaPixelId: "",
};

const digitsOnly = (value: string) => value.replace(/\D/g, "");

export function whatsappNumber(serviceId?: string) {
  const specific = serviceId ? contact.whatsappByService[serviceId] : undefined;
  const number = digitsOnly(specific || contact.whatsapp);
  return number.length === 8 ? `506${number}` : number;
}

/** Enlace wa.me con mensaje prellenado, o null si no hay número configurado. */
export function whatsappLink(message: string, serviceId?: string) {
  const number = whatsappNumber(serviceId);
  return number ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : null;
}

export function phoneLink() {
  const number = digitsOnly(contact.phone);
  if (!number) return null;
  // Números locales de 8 dígitos: se agrega el código de Costa Rica.
  return `tel:+${number.length === 8 ? `506${number}` : number}`;
}

export function socialLinks() {
  return Object.entries(contact.social)
    .filter(([, url]) => url.trim())
    .map(([network, url]) => ({ network, url, label: network[0].toUpperCase() + network.slice(1) }));
}
