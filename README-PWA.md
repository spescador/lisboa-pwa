# Lisboa en tu oído — PWA iPhone

Versión lista para iPhone/iPad y Android con **instalación en pantalla de inicio** y **modo offline**.

## Cómo usar
1. Sube la carpeta completa a un hosting con **HTTPS** (o usa `python -m http.server` en local para pruebas).
2. Abre la URL en el iPhone (Safari).
3. Toca **Compartir → Añadir a pantalla de inicio**.
4. Abre la app desde el icono; la guía funcionará **sin conexión** tras la primera carga.

## Notas iOS
- El audio requiere una **interacción del usuario** (ya incluido con el botón ▶).
- Las voces dependen del sistema. Para mejores voces en español: *Ajustes → Accesibilidad → Contenido hablado → Voces*.
- Service Worker y manifest funcionan en iOS 11.3+; requiere HTTPS.
