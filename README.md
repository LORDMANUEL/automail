<div align="center">

# AutoMail Aurora · 1.0.0

**Comunicaciones internas y felicitaciones automáticas en Thunderbird**

[![Thunderbird 153+](https://img.shields.io/badge/Thunderbird-153%2B-174b9a)](https://www.thunderbird.net/)
[![Release](https://img.shields.io/badge/Versión-1.0.0-087f88)](https://github.com/LORDMANUEL/automail/releases/tag/v1.0.0)
[![Páginas](https://img.shields.io/badge/Website-AutoMail-e7b650)](https://lordmanuel.github.io/automail/)

**Calendario · Colaboradores · Plantillas XHTML · Automatización**

[Descargar XPI](https://github.com/LORDMANUEL/automail/releases/tag/v1.0.0) · [Manual paso a paso](docs/MANUAL_AUTOMAIL_100.md) · [Kit Excel, fotos y plantillas](assets/automail-kit-1.0.zip)

</div>

## ¿Qué problema resuelve?

AutoMail convierte Thunderbird en un asistente para RR. HH. y comunicación interna. Una misma plantilla se utiliza con cada colaborador: el nombre, la foto, el puesto y los años de servicio cambian automáticamente. No necesita otro servidor ni almacenar contraseñas SMTP.

| Módulo | Uso |
|---|---|
| Calendario | Seleccionar personas por fecha, programar y cancelar, ver cumpleaños, aniversarios y festivos |
| Colaboradores | Importar CSV desde Excel a una libreta local, buscar y editar fichas, vincular fotografías por código |
| Plantillas | Aurora cumpleaños, Zafiro aniversario, Dorado Navidad, Año Nuevo, comunicado y XHTML propios |
| Automatización | Reglas por libreta específica, cuenta, hora, evento único o anual, felicitaciones personalizadas |
| Envíos | CCO privado para comunicados, CC/CCO opcional en felicitación, historial de resultados y revisión |

## Instalación

1. Descarga **correo-calendario-1.0.0.xpi** desde Releases o el canal Pages cuando esté publicado.
2. Thunderbird 153+: Complementos y temas → engranaje → Instalar complemento desde archivo.
3. Abre AutoMail. Las reglas automáticas nuevas están desactivadas.
4. Descarga el kit desde Contactos → Importar CSV → Kit Excel + carpetas.
5. Prepara una libreta local de empresa, importa el CSV, revisa fotos y configura remitente.
6. Prueba la vista previa y envía a tu cuenta de prueba antes de activar reglas reales.

**SHA-256 1.0.0:** `527c4c38a4ec8b60fa257aee8be52654d95cff701d6079a4d777e909877f0e46`

La versión anterior [0.7.2](https://github.com/LORDMANUEL/automail/releases/tag/v0.7.2) sigue disponible. La instalación de 1.0.0 preserva el ID del complemento y datos locales. Los cumpleaños automáticos de versiones anteriores necesitan seleccionar el alcance explícito de la libreta.

## Flujo de trabajo

**01. Preparar** Excel con código, nombre, correo, fecha de nacimiento, fecha de ingreso, puesto y sucursal. Guarda como CSV UTF-8. Foto: `00001.jpg` para código `00001`.

**02. Personalizar** elige plantilla XHTML y verifica el aspecto final. Variables: nombre, foto, empresa, puesto, sucursal, fecha, mensaje, anios y fecha_ingreso.

**03. Activar** cumpleaños y aniversario por separado, o crea un día festivo. Controla los envíos en el calendario. Mantén Thunderbird abierto.

### Capturas reales de laboratorio
Las primeras dos pantallas corresponden al candidato de interfaz anterior a 1.0.0; el correo de aniversario es de 1.0.0. Todos los datos e imágenes de prueba son ficticios.

| Calendario | Biblioteca de plantillas |
|---|---|
| ![Calendario](docs/01-calendario-080.png) | ![Vista previa](docs/02-plantillas-080.png) |

![Tarjeta de aniversario de cinco años, correo de prueba enviado desde Thunderbird](docs/03-aniversario-100.png)

![Vista previa final de aniversario con ilustración de ejemplo](docs/04-plantilla-demo-100.png)

## Validación técnica, 23 de diciembre de 2026 (HW)

- Thunderbird 162.0.2, perfil exclusivo de QA y SMTP local, sin retransmisión a Internet.
- Importación real: 3 empleados con fecha; vinculación real de 2 imágenes por código exacto; el selector de carpeta mostró una confirmación nativa, se validó el camino alternativo de selección múltiple.
- Cinco correos distintos capturados: un comunicado CCO 0.7.2, dos felicitaciones individuales 0.8, un festivo CCO 0.8 y un aniversario laboral de cinco años 1.0.0. Los cinco existen en Enviados del perfil de laboratorio. CCO ausente de encabezados recibidos. Foto incluida como imagen y adjunto de respaldo.
- Calendario: programación selectiva y cancelación antes de envío, sin recepción del correo cancelado. Persistencia tras reinicio; los envíos no se repitieron.
- Prueba simulada: 1,000 colaboradores, 500 duplicados rechazados/omitidos, 1,000 trabajos en diez lotes, 4 envíos únicos simulados, aniversarios, feriados, dos reinicios; estrés histórico de 100 con 99 aceptaciones simuladas, 1 revisión y cero duplicados.
- La aceptación SMTP no equivale a entrega confirmada a cada destinatario. No se hicieron pruebas con contactos reales ni se envió correo externo.
- El remitente QA inicial reportó revisión al interrumpirse la copia a Enviados. Se preservó para revisión sin reenvío. Las siguientes cuatro recepciones fueron independientes y verificadas.
- [Expediente de pruebas](docs/QA_100.md) y [manual](docs/MANUAL_AUTOMAIL_100.md). La aprobación de ATN y el despliegue a producción requieren validación adicional del operador.

## Límites y privacidad

500 colaboradores/fotos por importación; 100 trabajos por operación; 150 destinatarios por CCO; 5 envíos por tick. Divide empresas grandes en listas por departamento, siguiendo los límites de SMTP. Todas las reglas, fotos y datos quedan en el perfil local. No incluir información real en ejemplos o commits. Los festivos y cumpleaños se evalúan el día local; Thunderbird debe permanecer abierto. Revisa los trabajos inciertos antes de reintentar.

## Desarrollo y documentación

- [App Flow](docs/APP_FLOW.md) · [PRD](docs/PRD.md) · [TRD](docs/TRD.md) · [Privacidad](docs/PRIVACY.md)
- [Historial](docs/CHANGELOG.md) · [Manual 1.0](docs/MANUAL_AUTOMAIL_100.md)

Compila con Python 3.12+ y ejecuta pruebas Node.js 22+: `python tools/package_release.py` → `python tools/qa_v070.py`. La construcción normaliza los finales de línea; la compresión ZIP puede variar entre plataformas. La web Next.js se construye con `npm ci --prefix web` y `npm run build --prefix web`. GitHub Releases conserva los binarios versionados; no requiere subir GitHub Actions artifacts para compilar el XPI.

**Autor y derechos:** Luis Manuel Fajardo Rivera. Proyecto independiente de Mozilla/Thunderbird. El repositorio no concede una licencia de código abierto por omisión; las marcas y recursos de terceros siguen sujetos a sus propios derechos.
