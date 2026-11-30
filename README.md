# Soluciones Integrales

Sitio web de Soluciones Integrales (Costa Rica): gas LP, agua y bombeo,
fontanería, jardinería, estructuras metálicas y obra, con un solo equipo.

Publicado en Vercel: https://soluciones-six.vercel.app

## Antes de publicar: datos de contacto

Todos los datos de contacto y marketing están en **`app/data/contact.ts`**.
Lo que quede vacío se oculta solo, así que la web no muestra enlaces rotos.

| Campo | Para qué sirve |
| --- | --- |
| `whatsapp` | Número general (ej. `50688887777`). Activa los botones de WhatsApp y el envío del formulario. |
| `whatsappByService` | Opcional: un número por servicio (`gas`, `agua`, `fontaneria`, `jardineria`, `obra`). |
| `phone`, `email` | Se muestran en Contacto y en el pie de página. |
| `zones`, `hours` | Zonas de trabajo y horario. También se usan para Google. |
| `social` | Enlaces a Facebook, Instagram y TikTok. |
| `metaPixelId` | ID del Meta Pixel para los anuncios de Facebook e Instagram. |
| `siteUrl` | Dominio de la web. Si cambia, actualice también `public/robots.txt` y `public/sitemap.xml`. |

## Cómo llegan los clientes

- **Formulario de cotización:** arma el mensaje con nombre, teléfono, servicio,
  ubicación y detalle, y lo abre en WhatsApp listo para enviar. Si no hay
  WhatsApp configurado, usa el correo.
- **Botones de WhatsApp:** en el encabezado, el botón principal, el botón fijo en
  celular, el detalle de cada servicio y el pie de página.
- **Testimonios:** se muestran solo cuando hay alguno real y aprobado en
  `app/data/clients.json`.

## Meta Pixel (anuncios)

Con `metaPixelId` configurado se registran estos eventos:

- `PageView`: cada visita.
- `Contact`: clic en WhatsApp, teléfono o correo.
- `Lead`: envío del formulario de cotización (incluye el servicio elegido).

Para optimizar campañas de Meta, use `Lead` o `Contact` como evento de conversión.

## Desarrollo

Requiere Node.js `>=22.13.0`.

```bash
npm install
npm run dev     # servidor local
npm run build   # genera dist/client, que es lo que publica Vercel
npm test        # build + pruebas del HTML generado
npm run lint
```

Hecho con React 19 sobre [vinext](https://github.com/cloudflare/vinext). Las fotos
de trabajos están en `public/trabajos/` y su lista en `app/data/photos.json`.
