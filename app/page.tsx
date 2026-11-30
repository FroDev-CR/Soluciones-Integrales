import Image from "next/image";
import { PlasmaCanvas } from "./PlasmaCanvas";
import { Portfolio } from "./Portfolio";
import { ContactLink } from "./ContactLink";
import { contact, phoneLink, socialLinks, whatsappLink } from "./data/contact";
import { QuoteForm } from "./QuoteForm";

const process = [
  ["01", "Nos cuenta", "Escuchamos la necesidad y reunimos la información clave."],
  ["02", "Evaluamos", "El especialista indicado revisa el trabajo y define el alcance."],
  ["03", "Cotizamos", "Presentamos una propuesta clara, coordinada y sin sorpresas."],
  ["04", "Resolvemos", "Ejecutamos el trabajo y damos seguimiento hasta entregarlo."],
];

export default function Home() {
  const serviceLabels = ["Gas LP", "Agua y bombeo", "Fontanería", "Jardinería", "Construcción"];
  // Sin WhatsApp configurado, los botones de contacto llevan al formulario.
  const whatsapp = whatsappLink("Hola, vi su página y quiero cotizar un trabajo.");
  const quoteHref = whatsapp ?? "#contacto";
  const quoteChannel = whatsapp ? "whatsapp" : "form";
  const phone = phoneLink();
  const socials = socialLinks();

  return (
    <main>
      <section className="hero" id="inicio">
        <PlasmaCanvas />
        <div className="hero-shade" />

        <header className="site-header">
          <a className="brand" href="#inicio" aria-label="Soluciones Integrales, inicio">
            <Image src="/logo.png" alt="Soluciones Integrales" width={640} height={320} priority />
          </a>
          <nav aria-label="Navegación principal">
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#proyectos">Proyectos</a>
          </nav>
          <ContactLink className="header-cta" href={quoteHref} channel={quoteChannel}>
            {whatsapp ? "WhatsApp" : "Cotizar proyecto"}
          </ContactLink>
        </header>

        <div className="hero-content">
          <p className="eyebrow"><span /> Soluciones técnicas en Costa Rica</p>
          <h1>Un solo equipo.<br /><em>Todo resuelto.</em></h1>
          <p className="hero-copy">
            Especialistas en gas, agua, mantenimiento, estructuras y obra.
            Coordinamos cada detalle para que usted no tenga que hacerlo.
          </p>
          <div className="hero-actions">
            <ContactLink className="primary-button" href={quoteHref} channel={quoteChannel}>
              {whatsapp ? "Cotizar por WhatsApp" : "Solicitar cotización"} <span aria-hidden="true">↗</span>
            </ContactLink>
            <a className="secondary-button" href="#servicios">Explorar servicios</a>
          </div>
        </div>

        <div className="service-marquee" aria-label="Áreas de servicio">
          {serviceLabels.map((service) => <span key={service}><i /> {service}</span>)}
        </div>
      </section>

      <section className="intro section-shell" id="nosotros">
        <p className="section-kicker">Una red, no un directorio</p>
        <div className="intro-grid">
          <h2>Cuatro especialistas que trabajan como <em>uno.</em></h2>
          <div className="intro-copy">
            <p>
              Reunimos experiencia técnica en los sistemas que mantienen una propiedad funcionando:
              energía, agua, saneamiento, áreas verdes y construcción.
            </p>
            <p>
              Usted habla con un solo equipo. Nosotros coordinamos a la persona correcta para resolverlo.
            </p>
          </div>
        </div>
        <div className="impact-row" aria-label="Alcance de Soluciones Integrales">
          <div><strong>4</strong><span>especialistas</span></div>
          <div><strong>5</strong><span>frentes de servicio</span></div>
          <div><strong>1</strong><span>equipo coordinado</span></div>
        </div>
      </section>

      <Portfolio />

      <section className="property-section">
        <div className="section-shell property-shell">
          <div className="property-copy">
            <p className="section-kicker light">Trabajamos a su escala</p>
            <h2>Del hogar a la industria.</h2>
            <p>
              Adaptamos el equipo, la planificación y la solución al tamaño real del proyecto.
            </p>
          </div>
          <div className="property-list">
            <article>
              <span>01</span><h3>Residencial</h3><p>Reparaciones, instalaciones y mejoras para vivir con tranquilidad.</p>
            </article>
            <article>
              <span>02</span><h3>Comercial</h3><p>Mantenimiento coordinado para que su operación no se detenga.</p>
            </article>
            <article>
              <span>03</span><h3>Industrial</h3><p>Soluciones técnicas y de infraestructura con alcance definido.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="process-section section-shell">
        <div className="section-heading process-heading">
          <div>
            <p className="section-kicker">Así de simple</p>
            <h2>Un proceso claro de principio a fin.</h2>
          </div>
          <p>Menos vueltas. Mejor coordinación. Una respuesta concreta.</p>
        </div>
        <div className="process-grid">
          {process.map(([number, title, description]) => (
            <article key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div className="section-shell contact-grid">
          <div className="contact-copy">
            <p className="section-kicker light">Hablemos del proyecto</p>
            <h2>¿Qué necesita <em>resolver?</em></h2>
            <p>
              Cuéntenos brevemente qué sucede. Identificaremos el especialista y el siguiente paso.
            </p>
            <div className="contact-note">
              <span>Respuesta coordinada</span>
              <span>Cotización clara</span>
              <span>Atención en Costa Rica</span>
            </div>
            {(whatsapp || phone || contact.email || contact.zones.length > 0 || contact.hours) && (
              <ul className="contact-channels" aria-label="Otros medios de contacto">
                {whatsapp && (
                  <li><span>WhatsApp</span><ContactLink href={whatsapp} channel="whatsapp">Escríbanos directamente ↗</ContactLink></li>
                )}
                {phone && <li><span>Teléfono</span><ContactLink href={phone} channel="phone">{contact.phone}</ContactLink></li>}
                {contact.email && (
                  <li><span>Correo</span><ContactLink href={`mailto:${contact.email}`} channel="email">{contact.email}</ContactLink></li>
                )}
                {contact.zones.length > 0 && <li><span>Zonas</span><p>{contact.zones.join(", ")}{contact.zonesNote && ` ${contact.zonesNote}`}</p></li>}
                {contact.hours && <li><span>Horario</span><p>{contact.hours}</p></li>}
              </ul>
            )}
          </div>

          <QuoteForm />
        </div>
      </section>

      <footer>
        <div className="section-shell footer-grid">
          <a className="footer-brand" href="#inicio">Soluciones <strong>Integrales</strong></a>
          <p>Un solo equipo para mantener, reparar y construir mejor.</p>
          <div className="footer-links">
            <a href="#servicios">Servicios</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#contacto">Contacto</a>
          </div>
          <div className="footer-contact">
            {whatsapp && <ContactLink href={whatsapp} channel="whatsapp">WhatsApp</ContactLink>}
            {phone && <ContactLink href={phone} channel="phone">{contact.phone}</ContactLink>}
            {contact.email && <ContactLink href={`mailto:${contact.email}`} channel="email">{contact.email}</ContactLink>}
            {socials.map((social) => (
              <a key={social.network} href={social.url} target="_blank" rel="noopener noreferrer">{social.label}</a>
            ))}
            {contact.zones.length > 0 && <span>{contact.zones.join(" · ")}</span>}
          </div>
        </div>
        <div className="section-shell footer-bottom">
          <span>© {new Date().getFullYear()} Soluciones Integrales</span>
          <span>Costa Rica</span>
        </div>
      </footer>

      <ContactLink className="mobile-contact" href={quoteHref} channel={quoteChannel}>
        {whatsapp ? "Cotizar por WhatsApp" : "Cotizar"} <span>↗</span>
      </ContactLink>
    </main>
  );
}
