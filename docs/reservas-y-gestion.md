# Reservas reales, panel /gestion, avisos por Gmail y Brevo — propuesta

Estado: **propuesta, sin desarrollar ni contratar nada**. Pedido por Bea el 16/12/2026.

## Qué se quiere

1. Que se pueda reservar y pagar de verdad desde casitamatamala.com.
2. `casitamatamala.com/gestion`, con contraseña, solo para el propietario: bloquear días, cambiar fotos, contestar valoraciones, ver reservas.
3. Que cada reserva llegue como aviso al Gmail de la casa (casamatazuela@gmail.com).
4. Correos a huéspedes con **Brevo** (confirmación, guía de llegada en PDF, enlace de valoración) y lista de correos de huéspedes guardada en Brevo.

## Opción recomendada: sistema propio (Supabase + Brevo + pasarela de pago)

GitHub Pages solo sirve páginas estáticas, así que hace falta un "cerebro" detrás. Propuesta:

| Pieza | Para qué | Coste fijo |
| --- | --- | --- |
| **Supabase** (base de datos, usuarios, archivos y funciones) | Reservas, fechas bloqueadas, datos de huéspedes cifrados, valoraciones, fotos, inicio de sesión de /gestion | Plan gratuito (pausa el proyecto si pasa una semana sin uso; revisar límites antes de activarlo) |
| **Brevo** | Correos automáticos a huéspedes y al Gmail de la casa; lista de contactos de huéspedes | Plan gratuito con límite diario de envíos (confirmar el límite actual al crear la cuenta) |
| **Pasarela de pago** (Stripe o Redsys del banco) | Cobrar la reserva con tarjeta | Sin cuota en Stripe; comisión por cada pago. Redsys depende del banco. Confirmar tarifas antes de elegir |
| GitHub Pages (ya funciona) | La web | 0 € |

Cómo funciona una reserva:
1. El huésped elige fechas → la web consulta en Supabase qué noches están libres.
2. Rellena sus datos → se guardan cifrados en Supabase (nunca en la web ni en GitHub) y la fecha queda "pendiente de pago" unos minutos.
3. Paga en la pasarela → la pasarela avisa a una función de Supabase → la reserva pasa a "confirmada" y **las noches se tachan para todos**.
4. Brevo envía: al huésped, la confirmación con la guía de llegada en PDF (enlace privado que caduca); al Gmail de la casa, el aviso de nueva reserva. El correo del huésped se añade a la lista de Brevo.
5. Al terminar la estancia, Brevo envía el enlace personal para valorar.

Panel `/gestion`:
- Inicio de sesión con correo y contraseña de Supabase + segundo factor (código), solo para la cuenta del propietario (y la de Bea si se quiere).
- Pestañas: Calendario (bloquear/desbloquear días), Reservas (datos, exportar el parte de viajeros para SES.HOSPEDAJES), Valoraciones (aprobar y contestar), Fotos (subir, ordenar, quitar).
- Las fotos nuevas se guardan en Supabase Storage sin datos GPS.

Seguridad: HTTPS (activo), datos de huéspedes solo en Supabase con reglas de acceso por usuario (RLS), claves secretas solo en las funciones del servidor, copias de seguridad, borrado de datos de viajeros a los 3 años.

## Alternativa: motor de reservas (Smoobu, Lodgify, Beds24…)

Ya traen calendario, pagos, correos, app móvil y sincronización con Airbnb/Booking, pero tienen **cuota mensual** y su panel no es `/gestion` ni el diseño de la web. Interesa si la casa se va a anunciar también en Airbnb o Booking.

## Lo que hace falta de Bea y su padre

- Elegir opción (recomendada: sistema propio).
- Visto bueno para crear el proyecto gratuito de Supabase.
- Crear la cuenta gratuita de Brevo (a nombre de la casa) y verificar el dominio casitamatamala.com para enviar correos (registros DNS en Dinahosting).
- Que el propietario abra la cuenta de la pasarela de pago (pide NIF y cuenta bancaria).
- Precios por noche, limpieza, estancia mínima, horas de entrada y salida, capacidad.
- ~~Saber si la casa estará también en Airbnb o Booking~~ → **No** (Bea, 16/12/2026): la web es el único canal, no hace falta sincronizar calendarios. Refuerza la opción del sistema propio.

## Orden de trabajo propuesto

1. Supabase: tablas, reglas de acceso y /gestion con inicio de sesión (bloquear días y valoraciones primero).
2. Calendario público leyendo la disponibilidad real.
3. Brevo: dominio verificado, plantillas de correo y aviso al Gmail.
4. Pasarela de pago en modo pruebas → pruebas completas → modo real (solo con autorización).
5. Fotos desde /gestion y exportación del parte de viajeros.

## SES.HOSPEDAJES (registro de viajeros, RD 933/2021)

- El propietario no se queda con los DNI: al llegar solo comprueba que coinciden con la persona.
- Comunicación a SES.HOSPEDAJES en 24 h. El propietario debe darse de alta como establecimiento en sede.interior.gob.es (certificado digital o Cl@ve).
- Fase 1: en /gestion, botón para exportar cada reserva en el formato de fichero de SES.HOSPEDAJES y subirlo a mano.
- Fase 2: envío automático por su servicio web cuando el propietario tenga las credenciales (guardadas como secreto en Supabase).
- El registro se conserva 3 años, cifrado y solo visible para el propietario; después se borra automáticamente.
