# Dirección visual — propuesta v0.1

## Lo que tomo de la referencia

La referencia (una web de alojamiento de montaña con logotipo grande y foto de una casa de madera) funciona por:

- **Marco claro y silencioso**: fondo gris muy claro, sin adornos, la foto hace el trabajo.
- **Asimetría**: titular pequeño a la izquierda, foto grande desplazada a la derecha, mucho aire entre ambos.
- **Escala tipográfica extrema**: marca enorme arriba frente a etiquetas diminutas en mayúsculas espaciadas.
- **Texto vertical** como pie de foto, que da un toque editorial.
- **Navegación mínima**: icono de menú a la izquierda y dos enlaces de texto subrayados ("Request", "Book") a la derecha.

Lo que **no** tomo: su logotipo con serif de alto contraste. Tus requisitos piden sans serif, así que traslado ese contraste a pesos (fina frente a seminegrita) dentro de una sola familia.

## Lo que dicen las fotos de la casa

- Piedra caliza dorada, madera oscura en ventanales, teja roja, muros de piedra seca, césped verde y cielo azul intenso.
- Interior: paredes claras, suelo gris, textiles rosa empolvado y cuadros grandes con mucho color.
- Las fotos ya son cálidas. Si el fondo también fuera cálido (crema), todo se volvería "casa rural". Por eso la web es **fría y mineral** y deja que la calidez la pongan las fotos.

## Sistema

| Elemento | Decisión |
| --- | --- |
| Fondo | Papel gris frío `#eeefed` y variante `#e3e5e2` |
| Texto | Tinta `#141513`, gris `#7b7e78` para lo secundario |
| Color de sección | Verde pino `#1f3329` (reservas y menú) y tinta (entorno y pie) |
| Acento | Óxido `#9b4422`, sacado del corten de la pérgola. Solo en detalles: numeración, estado activo |
| Tipografía | Hanken Grotesk (variable, libre, alojada en la propia web). Titulares en peso 230–300, marca "Matamala" combinando fino y seminegrita |
| Etiquetas | Mayúsculas, 11–12 px, espaciado amplio |
| Botones | Rectangulares, borde fino, radio 0. Enlaces de texto subrayados con animación |
| Rejilla | 12 columnas, composiciones asimétricas, mucho espacio entre secciones |
| Movimiento | Fotos que se revelan con máscara de abajo arriba y un ligero zoom de salida; textos que suben con fundido; paralaje muy suave. Todo se desactiva con "reducir movimiento" |

## Estructura de la landing

**v0.2 (decisión de Bea, 15/12/2026): landing de una sola pantalla y cero textos sobre la casa.**

1. Cabecera: menú, Galería, Contacto y Reservar.
2. Marca grande "Casita Matamala".
3. Calendario de reservas a la izquierda (demo) y una foto grande a la derecha. En móvil, foto arriba y calendario debajo.
4. Al pulsar Reservar se abre a pantalla completa el paso 2: datos del titular (nombre, documento DNI/NIE/pasaporte, nacimiento, nacionalidad, contacto), dirección, factura a empresa opcional (razón social, NIF/CIF, dirección fiscal) y resumen con total IVA incluido. Paso 3 será el pago del proveedor.
5. Pie mínimo con enlaces legales.

Galería: dos columnas de fotos iguales, sin títulos ni filtros; clic para pantalla completa.

## Abierto a tu criterio

- Tipografía: alternativas a valorar si quieres más carácter, por ejemplo Instrument Sans, Geist o una de pago como Neue Haas Grotesk o Söhne (con licencia).
- Logotipo: ahora es tipográfico y provisional. Si tienes uno, lo sustituimos.
- Qué foto va en la portada (ahora la fachada de piedra).
