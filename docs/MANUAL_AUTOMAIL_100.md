# AutoMail 1.0.0 Aurora — Manual de operación

> Guía de operación. No actives envíos con contactos reales hasta completar la prueba de recepción y revisar las listas. Thunderbird 153+; ejecutado en Windows con Thunderbird 162.0.2.

## 1. Preparación (una vez)
Descarga el XPI autorizado desde Releases cuando esté publicado; en Thunderbird abre Complementos y temas, engranaje, Instalar complemento desde archivo; selecciona el XPI. Abre AutoMail desde el icono de la barra. Conserva una copia de seguridad del perfil: contactos, fotos y reglas se guardan localmente. Thunderbird debe seguir abierto y conectado al servidor SMTP a la hora de envío.

## 2. Excel, carpetas y contactos
En **Contactos y cumpleaños → Importar CSV → Kit Excel + carpetas** descarga y extrae el ZIP. Contiene Excel editable, CSV, carpeta Fotos, Plantillas y guía. Abre Colaboradores.xlsx. Quita la persona ficticia de ejemplo. Código de empleado único como texto, nombre, email, fecha de nacimiento AAAA-MM-DD; puesto y sucursal opcionales, fecha_ingreso opcional en AAAA-MM-DD. Guarda la hoja Colaboradores como CSV UTF-8 (coma o punto y coma). Puedes importar hasta 500 filas por lote. No se sobrescriben los existentes: los duplicados se cuentan como omitidos.
Crea una libreta local de la empresa en la agenda nativa, vuelve al complemento y selecciona esa libreta. No utilices Collected Addresses ni todas las libretas como destinatarios. Importa y verifica el total de aceptadas, existentes y rechazadas.

## 3. Fotografías
Nombra la imagen con el código exacto, por ejemplo 00001.jpg. Formatos JPG, PNG y WebP; máximo 8 MB por imagen. Importa carpeta Fotos o selecciona varias fotografías. El complemento pide confirmación y omite coincidencias ambiguas. La carpeta seleccionada solo se lee: la copia se conserva en almacenamiento local del perfil, con tamaño optimizado. Si falta foto, puedes editar un contacto concreto o usar una plantilla sin fotografía. No uses imágenes de otras personas ni fotos de empleados sin autorización interna.

## 4. Plantillas XHTML — sin editar código en el uso diario
Selecciona **Plantillas HTML**. La biblioteca muestra primero la vista previa, con cumpleaños Aurora, Navidad Dorado, Año Nuevo Zafiro y Aniversario laboral Zafiro. Usa Importar XHTML / HTML para cargar un diseño propio y guardar asunto, nombre y tipo (Cumpleaños o Comunicado). Abre Editar HTML / CSS (avanzado) únicamente si vas a crear una plantilla.
La vista previa es un ejemplo, no una garantía de render idéntico en todos los clientes. Usa **Correo compatible** para comprobar representación sin animación. En Redactar y programar, envía una prueba a TU propia cuenta antes de activar reglas. En el evento festivo puedes expandir la vista previa con el mensaje real.

![Vista previa real de Navidad Dorado](02-plantillas-080.png)

### Ejemplo XHTML personalizable
Usa tablas y estilos en línea para maximizar compatibilidad. Variables de AutoMail: nombre, nombre_pila, empresa, puesto, sucursal, codigo, fecha, mensaje, foto, logo, anios y fecha_ingreso. Las variables deben escribirse sin espacios. No incluyas scripts, imágenes remotas ni formularios. El sistema materializa datos de contacto y fotos, después envía a través de Thunderbird. El código de ejemplo es deliberadamente genérico.
```xhtml
<table role="presentation" width="100%" style="font-family:Arial,sans-serif">
  <tr><td align="center" style="background:#174b9a;color:#ffffff;padding:24px">
    {{logo}}<h1>¡Feliz cumpleaños, {{nombre}}!</h1>
  </td></tr>
  <tr><td align="center" style="background:#ffffff;color:#174b9a;padding:24px">
    {{foto}}
    <h2>{{nombre}}</h2>
    <p>{{puesto}} · {{sucursal}}</p>
    <p>{{mensaje}}</p>
  </td></tr>
  <tr><td style="background:#d8f5e9;color:#087e6f;padding:15px;text-align:center">
    Con aprecio, {{empresa}}
  </td></tr>
</table>
```
El asunto debe usar variables admitidas en texto como {{nombre}} y {{empresa}}; utiliza {{fecha}} en el cuerpo HTML. Edita las plantillas integradas o duplica su contenido. No uses la plantilla específica de una compañía para otra empresa.

## 5. Configurar cumpleaños
En Configuración elige nombre de empresa, remitente, plantilla de cumpleaños, hora y libreta/lista concreta de colaboradores. Elige Sin copias, CC o CCO y la lista que recibirá copia si corresponde. CCO es recomendado. Guarda primero sin automatización y comprueba destinatarios. Activa la casilla de cumpleaños automáticos solo al terminar la prueba. Una versión anterior con automatización global activa requiere seleccionar explícitamente una libreta en 1.0.

## 6. Aniversarios laborales
Importa la fecha_ingreso o edítala desde Foto / datos de un colaborador. Configuración: activa aniversarios laborales independientemente de cumpleaños, elige plantilla de aniversario y establece la libreta/identidad/hora. Los años se calculan por fecha exacta de ingreso; el mismo año de contratación no genera aniversario. Cada empleado recibe un saludo individual. Desde el calendario, también puedes seleccionar aniversarios específicos. No se repiten automáticamente en el mismo año.

![Aniversario laboral de cinco años en Enviados](03-aniversario-100.png)

## 7. Calendario
Selecciona el día: marca solamente los homenajeados deseados y pulsa Programar selección; Todos marca todos los del día. El calendario muestra cumpleaños en dorado, feriados en menta, enviados en verde y programados en azul. En día festivo/evento indica fecha, hora, recurrencia anual, remitente, lista CCO, plantilla de comunicado, mensaje y vista previa. Guarda pausado por defecto; activa al estar listo. Revisa los eventos en su fecha.
![Calendario real de prueba](01-calendario-080.png)

## 8. Envíos manuales y seguimiento
Redactar y programar: elegir remitente, plantilla, modo (CCO general, homenajeado + copia, mensajes separados), lista, mensaje y hora. La vista previa no envía nada. Expande participantes y privacidad; programa después de confirmar. El estado Programado puede cancelarse antes de enviar; Revisar indica interrupción o resultado incierto y no se reintenta solo. Consulta Enviados y SMTP antes de volver a programar. La confirmación SMTP no significa entrega final. Las reglas no se ejecutan cuando Thunderbird está cerrado; las felicitaciones/eventos automáticos se evalúan durante su día local. La cola de trabajos previamente programados se procesa al reiniciar.

## 9. Límites y respaldo
500 filas/fotos por importación, 100 programaciones por operación, 150 CCO por comunicado, 5 envíos por tick. Empresas grandes: usar lotes y listas por departamento con límites compatibles con su SMTP. El almacenamiento de fotos y contactos es local; respalda el perfil completo con Thunderbird cerrado. No publiques fotos ni contactos reales en GitHub.
