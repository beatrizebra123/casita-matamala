# CLAUDE.md — Instrucciones permanentes del proyecto Casita Matamala

Web profesional para **Casita Matamala**, casa de alquiler vacacional. **Nunca llamarla "casa rural"** (decisión de Bea) ni decir dónde está exactamente en los textos: hablar del campo y la sierra de Segovia. Dirección creativa: Bea (diseñadora gráfica). Propietario: su padre.

## Pila técnica

- **Astro + TypeScript**, HTML, CSS y JavaScript sin frameworks de UI.
- Salida **estática**; alojamiento previsto en **Cloudflare Pages**.
- **Supabase** solo cuando haga falta (panel privado, base de conocimiento).
- Integraciones externas por **API o widget** (motor de reservas, IA).
- Principios: simplicidad, rendimiento, seguridad, mantenimiento fácil y **coste recurrente mínimo**.
- No añadir frameworks, dependencias ni servicios sin una razón clara. Proponer antes de instalar.

## Reglas que no se pueden saltar

1. **Privacidad de la ubicación.** Nunca publicar ni guardar en el repositorio la dirección exacta, coordenadas, instrucciones de acceso ni fotos que permitan localizar la casa (por ejemplo, la fachada a la calle o capturas de mapa). Solo se puede decir "Matamala". Esa información solo la recibe el huésped tras confirmar la reserva, a través del proveedor de reservas: **la guía de llegada en PDF se envía por correo y se ofrece para descargar en la confirmación** (decisión de Bea), nunca desde el repositorio ni una URL pública.
2. **Fotos.** Usar solo fotografías reales de la casa. No sustituir por stock ni retocar su contenido sin autorización. Antes de añadir una foto al repositorio, eliminar sus metadatos EXIF/GPS.
3. **Secretos.** Claves y credenciales solo en variables de entorno (`.env`, `.dev.vars`), nunca en git. Las claves de IA y de reservas viven solo en el servidor, nunca con prefijo `PUBLIC_`.
4. **No inventar datos**: ni legales, ni fiscales, ni licencias turísticas, ni precios, ni capacidad, ni políticas. Mostrar "Pendiente" hasta que se faciliten.
5. **Costes.** No contratar servicios, activar suscripciones, comprar ni usar APIs de pago sin aprobación explícita. Toda propuesta de integración indica: coste mensual, coste por uso, comisiones, limitaciones, alternativas gratuitas y qué pasa si se deja de pagar.
6. **Publicación.** No desplegar a producción ni conectar el dominio sin autorización. La web lleva `noindex` mientras esté en desarrollo.
7. **GitHub.** Repositorio **público** (decisión de Bea, 16/12/2026, para la web en GitHub Pages con el dominio **casitamatamala.com** (comprado por Bea en Dinahosting, solo dominio; DNS apuntando a GitHub)), independiente. Todo lo que se suba es visible para cualquiera: nada de secretos, guía de llegada ni datos de ubicación. Los enlaces internos se escriben siempre con `url()` de `src/data/site.ts` (por si la base vuelve a cambiar). No tocar otros repositorios de la cuenta. Commits descriptivos en español.

## Reglas estéticas (dirección creativa)

- Editorial, contemporánea, ultra visual. Más cerca de arquitectura o alojamiento boutique que de "casa rural".
- Tipografía **DM Sans**; todos los tamaños llevan +2 px sobre la escala original (decisión de Bea, 16/12/2026; los tokens `--fs-*` ya lo incluyen). **Todo el texto normal usa el mismo tamaño, `var(--fs-body)`**, en todas las páginas; solo cambian títulos, etiquetas y créditos. **Nada de cursivas, itálicas, manuscritas ni caligráficas.**
- **La web es una hoja que flota sobre una foto de fondo fija** (como la referencia), con margen alrededor y esquinas redondeadas (14 px; el mapa, 10 px).
- **Títulos pequeños, en MAYÚSCULAS, peso fino y espaciados.** Nada de títulos enormes ni palabras en negrita.
- Ordenador: sin botón de menú; navegación en texto Inicio · Galería · Contacto y botón Reservar. El menú desplegable solo en móvil.
- **Sin cremas ni beiges.** Paleta actual: hoja blanca de papel, texto marrón chocolate `#2b1a12`, acento cálido `#9b4422` para avisos, botón Reservar activo naranja marrón `#b8642a`.
- **Botones rectangulares** (radio 0) o enlaces de texto subrayados. Nada de botones "pill".
- Sin sombras innecesarias, sin exceso de tarjetas, sin iconos decorativos, sin estética de app.
- **Sin líneas divisorias** (`--line: transparent`). Sin botón Reservar en la cabecera (la reserva está en la portada). Pie sin "©": solo enlaces legales.
- Botón del asistente: círculo **azul pastel** (`--sky`) con una carita feliz. Tira de galería con flechas debajo, sin recuadro, una en cada extremo. El bloque de características no lleva título visible (Bea quitó "Información"; queda solo para lectores de pantalla). Debajo, frase y enlace que abre el asistente de IA, que se llama **IAlf** (`site.assistantName`).
- Calendario: un solo mes a la vista, sin la palabra "Reservar" encima; la selección se mantiene al cambiar de mes. El botón Reservar se pone naranja marrón (`--berry`) cuando hay entrada y salida elegidas.
- El formulario de datos de la reserva es una **ventana emergente** centrada (no pantalla completa); se cierra con ✕, Escape o clic fuera. Fondo blanco y letras marrones, sin barra de scroll visible, sin indicador de pasos: empieza directamente en "Tus datos". Un bloque por huésped con los datos del registro de viajeros (RD 933/2021, anexo I; SES.HOSPEDAJES): nombre, dos apellidos, sexo, nacimiento, nacionalidad, documento y **número de soporte** (DNI/NIE), residencia, contacto (obligatorio solo el titular), parentesco si es menor; menores de 14 sin documento. Los datos de huéspedes nunca se guardan en el navegador ni en el repositorio. Al confirmarse una reserva, sus noches quedan tachadas en el calendario (demo: evento `booking:confirmed`; producción: disponibilidad del proveedor).
- **Textos legales** en `src/legal/*.md` (borradores, con «Pendiente» donde faltan datos de la propiedad; revisión profesional antes de publicar). Cancelación decidida: >30 días 100 %, 30-15 días 50 %, ≤14 días o no presentarse 0 %.
- Móvil: Inicio, Galería, Qué hacer y Contacto van dentro del botón de **tres líneas** (se convierte en X al abrir). El menú abierto tiene colores invertidos (fondo marrón, letras blancas), palabras arriba y pequeñas.
- **Colores invertidos (16/12/2026):** hoja **blanca con textura de papel** (`--paper: #fdfdfb`, grano SVG en `.sheet`) y **todo el texto, flechas y líneas en marrón chocolate** (`--ink: #2b1a12`; sin grises; lo no disponible del calendario va tachado). El mapa de la zona va sobre fondo marrón con trazos blancos; el menú móvil abierto, fondo marrón y letras blancas.
- Favicon: **cordillera de Guadarrama en tinta negra**, sin fondo, elegida por Bea el 17/12/2026 (`public/favicon-48.png`, con trazo reforzado para que se vea pequeño; `favicon.png`; `apple-touch-icon.png` sobre blanco). Confirmar con Bea el origen y la licencia de la imagen.
- Botón flotante circular del asistente abajo a la derecha (simulación hasta la fase 5; `site.chatbotEnabled`).
- Navegación: Inicio · Galería · Qué hacer · Contacto. **Qué hacer** (`/que-hacer`, datos en `src/data/plans.ts`) tiene Restaurantes, Tiendas y Qué ver de la guía de Bea, en español y con sus enlaces; en ordenador tres columnas, en móvil pestañas arriba y solo la sección elegida (Restaurantes por defecto). Debajo, tira con fotos de Segovia, La Granja y Sotosalbos de Wikimedia Commons (licencia libre, siempre con crédito de autor y licencia; ahora enlazadas desde Commons, antes de publicar descargarlas con permiso y servirlas desde la web). Nunca incluir el enlace de ubicación de la casa; nunca copiar de esa guía cómo llegar, la puerta, la caja de llaves ni códigos.
- Contacto: solo WhatsApp, teléfono y correo (casamatazuela@gmail.com). Sin formulario: el único formulario es el de datos/factura al finalizar la reserva.
- **Portada** (orden fijado por Bea): hueco a la izquierda con "CASITA MATAMALA" sangrado y pequeño y debajo un párrafo corto para SEO, foto de la terraza con las butacas amarillas (`porcheTerraza`) hasta el borde derecho de la hoja (sin animación) → debajo, a la izquierda "Información" (características en 2 columnas) y a la derecha el calendario con el resumen de reserva debajo (en móvil, uno tras otro: características → calendario → frase de IAlf debajo de las reservas) → tira de galería que enlaza a /galeria y, **a su lado** (en móvil debajo), mapa **estático** de la zona (`ZoneMap.astro`, SVG dibujado con datos de OpenStreetMap, con crédito; fondo marrón con trazos blancos) con un círculo azul pastel alrededor de Matabuena y Matamala; nunca señalar la casa → valoraciones de huéspedes (cada una en un recuadro con línea negra de 1 px que se ajusta a su contenido y fondo azul pastel `#a9d4ee` y texto marrón, decisión de Bea; demo; sin botón público: solo valoran huéspedes que ya se alojaron, con el enlace que reciben por correo al terminar la estancia; nunca reseñas inventadas). → suscripción por correo centrada, sin título visible ni "sin spam" (`Newsletter.astro`), con casilla de consentimiento; envía a un formulario de Brevo (`site.newsletterAction`, lista 3 "Suscriptores web (ofertas)", con doble confirmación); los huéspedes van a la lista 4 "Huéspedes". La clave API de Brevo solo en `.env`/secretos del servidor. **Cero textos** explicativos sobre la casa.
- **Galería** agrupada por espacios (Exterior, Salón, Cocina, Dormitorios, Baño, Jardín, Entorno; solo los que tengan fotos), sin animaciones en las imágenes.
- Sin mini título/marca pequeña en cabecera ni pie.
- Poco texto, mucho espacio, jerarquías claras, fotos grandes y composiciones asimétricas.
- Animaciones sutiles; respetar `prefers-reduced-motion`.
- No copiar literalmente las webs de referencia: interpretar su lenguaje.

## Estructura

```
src/
  assets/photos/     Fotos reales (sin EXIF). Astro genera AVIF/WebP.
  components/        Componentes reutilizables (Header, Footer, Photo)
  components/booking/ Calendario (paso 1) y formulario de datos (paso 2), ambos demo
  data/              site.ts (datos públicos) y photos.ts (catálogo de fotos)
  layouts/           BaseLayout
  pages/             index, galeria, contacto, legal/[slug], 404
  scripts/           reveal.ts (animaciones de entrada)
  styles/global.css  Tokens de diseño y utilidades
docs/                Planificación y dirección visual
```

- Las imágenes se usan siempre con `<Photo>` (nunca `<img>` directo).
- El botón **Reservar** apunta a `/#reservar` (constante `BOOKING_ANCHOR`).
- i18n preparado en `astro.config.mjs`: español por defecto, inglés en `/en/` cuando exista contenido.

## Fases

1. Configuración técnica, repositorio, entorno local y estructura. ← **actual**
2. Análisis de referencias y diseño de la landing.
3. Galería, contacto y responsive.
4. Motor de reservas, pagos y correos (comparativa antes de contratar).
5. Asistente de IA y base de conocimiento.
6. Panel privado `/gestion` (`src/pages/gestion.astro`, rediseño de Bea): fondo blanco y letras marrones como una landing, todo centrado; secciones Calendario (calendario visual: dos clics para bloquear, clic en bloqueado para desbloquear), **Casa y precios** (huéspedes, dormitorios, baños, mascotas, precio por noche, limpieza y estancia mínima; tabla `house_settings`, una sola fila, lectura pública y solo admin cambia; la web la lee al construir con `loadHouse()` de `src/data/house.ts` y calcula el total del resumen de reserva; datos de Bea 18/12/2026: 6 huéspedes, 3 dormitorios, 2 baños, mascotas sí, 100 €/noche, limpieza 100 €), Reservas (próximas/anteriores, con datos de huéspedes, factura en el bucket privado `facturas` y su valoración), Valoraciones (publicar y contestar; la respuesta sale en la portada) Galería (añadir, sustituir, ordenar, ocultar, **poner en portada** y **poner de fondo**, la foto detrás de la hoja blanca, columna `is_background` y RPC `set_fondo`; las subidas se reescalan en el navegador y pierden el EXIF) y Documentos (todas las facturas, filtro por año y nombre). Solo cuentas de la tabla `admins`. Las fotos de la web se leen de la tabla `photos` al construir (`loadPhotos()`; 'repo/<id>' = foto original) y la web se reconstruye cada 10 min (en la práctica GitHub lo hace cada pocas horas). Para que los cambios se vean **al momento**, `src/scripts/live.ts` (cargado en todas las páginas) lee al abrir la página portada, fondo, galería, datos de la casa y precios de Supabase y, si difieren de lo construido, los cambia en el navegador (fotos originales desde `/fotos.json`, que lista sus versiones optimizadas). Los elementos llevan `data-live-*` y `data-fact`.
7. SEO, seguridad, textos legales y pruebas.
8. Publicación y dominio (solo con autorización).

Cada fase se revisa con Bea antes de pasar a la siguiente. Explicar las decisiones de forma sencilla.

## Comandos

- `npm run dev` — servidor local en http://localhost:4321
- `npm run build` — comprueba tipos y genera `dist/`
- `npm run preview` — sirve la build localmente
