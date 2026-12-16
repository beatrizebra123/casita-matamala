# Panel privado de gestión (`/gestion`) — propuesta de arquitectura

Estado: **propuesta, sin desarrollar** (fase 6). Pedido por Bea el 15/12/2026: el propietario necesita bloquear fechas y ver "todo lo de gestión" desde la web, entrando con contraseña.

## Ruta, no subdominio

- `midominio.com/gestion` es una **ruta** (una página dentro de la misma web). Es lo que se propone.
- `gestion.midominio.com` sería un **subdominio**. También es posible, pero no aporta nada aquí y obliga a configurar más DNS.
- La página no aparece en el menú, lleva `noindex` y no se puede ver sin iniciar sesión.

## Qué se podrá hacer dentro

1. **Calendario**: ver reservas y bloquear o desbloquear fechas (las fechas bloqueadas se ven tachadas en el calendario público al momento).
2. **Reservas**: lista con huésped, fechas, importe y estado; datos de factura del formulario.
3. **Valoraciones**: aprobar o rechazar antes de que se publiquen.
4. **Guía de llegada**: subir o cambiar el PDF que reciben los huéspedes confirmados (nunca público).
5. Más adelante, si hace falta: precios por temporada y textos de la base de conocimiento de IAlf.

## Cómo se entra (contraseña)

Recomendado: **Cloudflare Access** delante de `/gestion`.
- Se entra con el correo autorizado (el del propietario y el de Bea) y un código que llega al correo, o con cuenta de Google. No guardamos contraseñas nosotros.
- Encaja con el alojamiento previsto (Cloudflare Pages). Tiene plan gratuito para pocos usuarios (confirmar condiciones antes de activarlo).
- Alternativa: inicio de sesión con Supabase Auth (correo y contraseña), si más adelante el panel guarda datos propios en Supabase.

## De dónde salen los datos

Depende del **motor de reservas** que se elija en la fase 4:
- Smoobu, Lodgify, Beds24 y similares ya tienen su propio panel y app móvil para bloquear fechas y ver reservas, y sincronizan con Airbnb y Booking.
- Opción A (más barata y rápida): usar ese panel del proveedor y que `/gestion` sea solo un acceso directo más lo que el proveedor no hace (valoraciones, guía PDF).
- Opción B (todo en nuestra web): `/gestion` habla con la API del proveedor desde el servidor (Cloudflare Pages Functions). Las claves viven solo en el servidor, nunca en el navegador ni en git.

## Decisiones pendientes

- Motor de reservas (fase 4): condiciona qué se puede hacer desde `/gestion` y cuánto cuesta.
- Qué correos pueden entrar.
- Opción A o B.

No se contrata ni se activa nada (Cloudflare Access, Supabase, API del proveedor) sin aprobación.
