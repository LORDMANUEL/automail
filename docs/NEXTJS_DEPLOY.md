# Despliegue web AutoMail - Next.js

La web utiliza Next.js 16 con exportación estática. No necesita un servidor Next.js.

1. El flujo `pages.yml` construye `web/out`, valida el sitio y exporta a `docs/` y la raíz.
2. El flujo **Deploy AutoMail static Pages** (archivo histórico `jekyll-gh-pages.yml`) comprueba que cada CSS, JavaScript e imagen local referenciada exista.
3. Se publica `docs/` directamente con GitHub Actions, sin procesar con Jekyll. Jekyll excluía los directorios con guion bajo y causaba errores 404 en `_next/`, dejando la página sin estilos.
4. El despliegue se ejecuta también al terminar correctamente la exportación, usando la última rama main. Se conserva un único artefacto requerido por GitHub Pages; no se generan artefactos adicionales para la entrega XPI.

## Verificar

- Web: https://lordmanuel.github.io/automail/
- Galería: https://lordmanuel.github.io/automail/#pantallas
- Actualizaciones: https://lordmanuel.github.io/automail/updates.json
- Acciones: https://github.com/LORDMANUEL/automail/actions

Abra la web en una ventana privada y confirme que cargan estilos, imágenes y navegación. En la pestaña Network del navegador, confirme HTTP 200 para los recursos /automail/_next/. El manifiesto y el XPI deben coincidir con la versión y SHA-256 del release oficial.

Las capturas Aurora se obtuvieron en perfiles de prueba con datos ficticios. La web no almacena credenciales SMTP.
