# Casita Matamala — web

Web de Casita Matamala, casa de alquiler vacacional en la sierra de Segovia. Proyecto privado.

## Requisitos

- Node.js 22 o superior (probado con Node 26)
- npm

## Puesta en marcha

```bash
npm install
npm run dev
```

Abre http://localhost:4321 en el navegador. Los cambios en los archivos se ven al instante.

## Comandos

| Comando           | Qué hace                                        |
| ----------------- | ----------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga automática   |
| `npm run build`   | Comprueba TypeScript y genera la web en `dist/` |
| `npm run preview` | Sirve la versión compilada para revisarla       |

## Estado (fase 1)

- Landing con hero, presentación, **calendario de reservas de demostración**, espacios, datos de la casa, entorno, galería, preguntas y llamada a reservar.
- Galería con filtros por espacio y visor a pantalla completa.
- Contacto con formulario de demostración (no envía datos).
- Páginas legales vacías, enlazadas desde el pie.
- La web lleva `noindex` mientras esté en desarrollo.

Todo lo que dice "Pendiente" o "Demostración" espera datos reales o una integración aprobada.

## Variables de entorno

Copia `.env.example` como `.env`. El `.env` nunca se sube al repositorio. En esta fase no se usa ninguna.

## Documentación

- [CLAUDE.md](CLAUDE.md): reglas permanentes del proyecto
- [docs/direccion-visual.md](docs/direccion-visual.md): propuesta de dirección visual
- [docs/plan.md](docs/plan.md): fases, decisiones pendientes y material que falta
