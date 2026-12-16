# Plan y pendientes

## Fase 1 — hecho

- [x] Entorno comprobado: Node 26, npm 11. Git y GitHub CLI **no instalados**.
- [x] Proyecto Astro 7 + TypeScript estricto en carpeta propia.
- [x] Estructura de páginas y componentes.
- [x] README, CLAUDE.md, `.gitignore`, `.env.example`.
- [x] Propuesta de dirección visual ([direccion-visual.md](direccion-visual.md)).
- [x] Landing v0.1 con fotos reales y calendario de demostración.
- [x] Galería con filtros y visor; contacto con formulario de demostración.
- [x] Compila sin errores (`npm run build`).
- [ ] Repositorio privado en GitHub (requiere instalar Git y GitHub CLI e iniciar sesión).

## Material que falta

- Fotos de **mayor resolución** (las actuales miden entre 1440 y 2048 px de ancho; para imágenes a pantalla completa conviene 3000 px o más).
- Fotos de **salón, cocina, baños** y más del jardín y el porche.
- Más **referencias visuales** (webs que te gusten).
- Datos: capacidad, dormitorios, baños, horarios de entrada y salida, normas, mascotas, equipamiento.
- Correo y teléfono públicos de contacto.
- Logotipo, si existe.

## Fotos excluidas a propósito

- Fachada a la calle con la puerta señalada y la captura de mapa: permiten localizar la casa.
- Los documentos "Cómo llegar", "Recomendaciones" y la guía de Canva están fuera de la carpeta del proyecto y fuera de git. Las recomendaciones servirán para el asistente y la sección de entorno (fase 5).

## Decisiones próximas

- Fase 4: comparativa de motores de reservas (Smoobu, Lodgify, Hostaway, Beds24, etc.) con costes, comisiones, personalización y correos.
  - **Requisito de Bea:** al confirmarse la reserva, el huésped recibe por correo la guía de llegada ("Cómo llegar") y puede descargarla en PDF desde la confirmación. El PDF nunca va en el repositorio ni en una URL pública: lo guarda y lo envía el proveedor de reservas (o un enlace privado que caduca), solo a reservas confirmadas. Valorar en la comparativa qué proveedores permiten adjuntar documentos o enviar mensajes automáticos.
  - **Valoraciones (decidido por Bea):** solo valoran quienes se han alojado. Al terminar la estancia reciben por correo un enlace personal (`/?valorar=<código>`) que abre la ventana de valoración; no hay botón público. Pendiente: generar y validar el código (un solo uso), moderación antes de publicar y almacenamiento en el proveedor de reservas o en Supabase. La demo actual se abre con `/?valorar=demo` y no guarda nada. Nunca reseñas inventadas.
- Antes de publicar: las fotos de la zona de "Qué hacer" (Wikimedia Commons) se enlazan ahora desde Commons. Descargarlas (con permiso de Bea), optimizarlas y servirlas desde la propia web, manteniendo el crédito y la licencia (CC BY-SA 3.0 / CC BY 2.0 / CC BY-SA 3.0 ES).
- **Registro de viajeros (RD 933/2021):** el proveedor de reservas o el servidor debe guardar cifrados los datos de cada huésped (3 años), comunicarlos a SES.HOSPEDAJES en 24 h desde la reserva y desde la entrada, y conservar los datos del pago que aporte la pasarela. Valorar en la comparativa qué proveedores lo hacen solos (o integraciones tipo Chekin). Antes, la propiedad debe darse de alta en SES.HOSPEDAJES y facilitar titular, NIF y número de registro turístico de Castilla y León.
- **Textos legales:** borradores en `src/legal/`. Completar los «Pendiente» y revisar con un profesional antes de publicar.
- Fase 5: proveedor de IA y límites de consumo.
- Fase 6: panel privado **`/gestion`** (ruta, no subdominio; pedido por Bea): bloquear fechas, reservas, moderar valoraciones y guía PDF, con acceso por correo autorizado. Propuesta en `docs/gestion.md`; sin desarrollar.
