# Matriz de lanzamiento y pendientes — AutoMail 0.7.2

| Requisito | Estado y comprobación |
| --- | --- |
| Next.js export estático | GitHub Actions CI |
| Sitio público GitHub Pages | Publicado; verificación de renderizado independiente pendiente |
| Fuente XPI 0.7.2 | Publicada en la etiqueta `v0.7.2` (`5abb7214f40b220deea5d1a1e46a7cadb954d14f`) |
| Descarga XPI por HTTPS | [Release oficial GitHub](https://github.com/LORDMANUEL/automail/releases/tag/v0.7.2), publicado el 27/10/2026 |
| update_url persistente | https://lordmanuel.github.io/automail/updates.json |
| SHA-256 del XPI 0.7.2 | `e329d382cbe19702a375ffcdad2413773933d12562d81b340369b5892a12976c` (301 316 bytes) |
| Reproducibilidad | 23/12/2026: XPI publicado idéntico byte por byte a compilación de la etiqueta y de `main`; canal raíz y `docs/` validados en clon |
| Revisión ATN | No equivale a aprobación ATN |
| Pruebas Thunderbird 153+ | Pendiente verificación independiente en instalación real y perfil desechable |
| Upgrade 0.7.1 → 0.7.2 | Simulación aprobada; instalación real pendiente |
| Envíos y recuperación | QA offline: 100 trabajos conservados, 99 aceptaciones SMTP simuladas, 1 revisión por envío ambiguo, 0 duplicados y 3 reinicios simulados; no demuestra envío real |

Publicar una web correctamente no equivale a aprobar un instalador ni a certificar un correo recibido. El complemento requiere Thunderbird abierto para programaciones y debe probarse con datos sintéticos en un perfil aislado, utilizando un servidor de pruebas local que no reenvíe mensajes.
