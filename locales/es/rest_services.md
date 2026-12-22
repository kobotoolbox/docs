# Usar los servicios REST de KoboToolbox
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/7fb3b69c9d6a7bee31da84dd294b3fe09fb778be/source/rest_services.md" class="reference">19 de noviembre de 2026</a>


Los **servicios REST** de KoboToolbox, cuyo nombre hace referencia a la transferencia de estado representacional (REST), te permiten transferir automáticamente los nuevos envíos de un proyecto a aplicaciones o servidores externos. Esto puede ayudarte a integrar KoboToolbox con otros sistemas, automatizar flujos de trabajo y reducir las transferencias manuales de datos.

Los servicios REST también pueden servir para crear **copias de seguridad de los datos sin procesar** en un servidor externo. Los datos quedan almacenados allí aunque los envíos originales se editen o se eliminen en KoboToolbox.

Los servicios REST transfieren los envíos a una dirección web, o localizador uniforme de recursos (URL). La aplicación receptora proporciona esta dirección, llamada **URL del endpoint**. Puedes elegir qué campos enviar, configurar la autenticación y personalizar el formato de los datos.

Este artículo explica cómo crear y configurar servicios REST, qué opciones de configuración hay disponibles y cómo gestionar la entrega de los envíos.

## Cómo funcionan los servicios REST

Los servicios REST usan **webhooks** para enviar datos de KoboToolbox a sistemas externos de forma automática. Un **webhook** es una conexión que envía información a una URL determinada cuando se produce un evento.

A diferencia de la [interfaz de programación de aplicaciones (API)](https://support.kobotoolbox.org/es/api.html) de KoboToolbox, que permite a las aplicaciones externas **solicitar** datos a KoboToolbox, los servicios REST **envían** datos automáticamente a una aplicación externa cuando se recibe un nuevo envío.

Cuando KoboToolbox recibe un nuevo envío, el servicio REST configurado transfiere los datos del envío a la URL del endpoint de la aplicación receptora mediante una **solicitud POST del protocolo de transferencia de hipertexto (HTTP)**.

Los servicios REST ofrecen:
* **Formatos JSON y XML:** Elige el formato que requiera la aplicación receptora: notación de objetos de JavaScript (JSON) o lenguaje de marcado extensible (XML).
* **Autenticación:** Configura credenciales o encabezados HTTP personalizados para autorizar las solicitudes.
* **Selección de campos:** Envía todos los campos del envío o solo los que selecciones.
* **Envoltorios personalizados:** Personaliza la estructura de los datos JSON que se envían a la aplicación receptora.
* **Notificaciones de errores y reintentos:** Puedes recibir notificaciones de las solicitudes fallidas. KoboToolbox reintenta automáticamente la entrega en ciertos casos.

<p class="note">
  <strong>Nota:</strong> Los servicios REST solo envían datos cuando se crea un nuevo envío. Los cambios en los envíos existentes, incluidas las ediciones y las eliminaciones, no se envían automáticamente a la aplicación receptora.
</p>

## Crear un servicio REST

Antes de crear un servicio REST, necesitas una **URL del endpoint** que te proporcione la aplicación o el servidor que recibirá tus envíos de KoboToolbox. Según la aplicación receptora, es posible que también necesites credenciales de autenticación e información sobre el formato de datos requerido.

Para crear un servicio REST:
1. Abre tu proyecto de KoboToolbox.
2. Ve a **CONFIGURACIONES > Servicios REST**.
3. Haz clic en **Registrar un Nuevo servicio**.
4. Configura el servicio con las opciones que se describen a continuación.
5. Haz clic en **Crear** para guardar el servicio.

![Ventana para registrar un nuevo servicio REST](/images/rest_services/new_rest.png)

### Configurar el servicio

La ventana de configuración del servicio REST contiene varios campos que determinan cómo se entregan los envíos a la aplicación receptora.

<!-- Verificar en KoboToolbox (KPI) la etiqueta «CONFIGURACIONES» en la navegación del proyecto y las etiquetas «Recibir notificaciones por correo electrónico», «Tipo», «Seguridad» y «Autenticación básica» en la ventana de configuración del servicio REST. -->

| Campo | Descripción |
| :---- | :---------- |
| Nombre | Introduce un nombre descriptivo para identificar el servicio REST en tu proyecto de KoboToolbox. El nombre te sirve de referencia y no afecta a los datos que se envían a la aplicación externa. |
| URL del endpoint | Introduce la dirección web a la que KoboToolbox debe transferir los nuevos envíos. Esta URL debe proporcionarla la aplicación receptora o quien administre el servidor externo. Usa un endpoint con el protocolo seguro de transferencia de hipertexto (HTTPS) para proteger los datos durante la transmisión. |
| Activado | Selecciona **Activado** para activar el servicio REST y permitir que KoboToolbox transfiera los nuevos envíos al endpoint configurado. Puedes desactivar el servicio para detener la entrega de nuevos envíos sin eliminar su configuración. |
| Recibir notificaciones por correo electrónico | Activa esta opción para recibir notificaciones por correo electrónico cuando falle la entrega de un envío. Esto puede ayudarte a identificar problemas de conexión o errores relacionados con la aplicación receptora. |
| Tipo | <p>Elige el formato en el que se enviarán los datos de los envíos:</p><ul><li><strong>JSON:</strong> Los envíos se transfieren en formato JSON, de uso habitual en las aplicaciones web y las API.</li><li><strong>XML:</strong> Los envíos se transfieren en formato XML, que algunos sistemas externos pueden requerir.</li></ul><p>Selecciona el formato compatible con la aplicación receptora. Si tienes dudas, consulta la documentación de integración de la aplicación.</p> |
| Seguridad | <p>Elige el método de autenticación que requiera la aplicación receptora.</p><ul><li><strong>Sin autorización:</strong> Usa esta opción cuando el endpoint no requiera autenticación HTTP o cuando esta se realice mediante encabezados HTTP personalizados.</li><li><strong>Autenticación básica:</strong> Usa esta opción cuando el endpoint requiera un nombre de usuario y una contraseña.</li></ul><p>Si seleccionas Autenticación básica, introduce en los campos correspondientes las credenciales que te proporcione la aplicación receptora.</p> |
| Seleccionar subconjunto de campos | <p>Limita los campos que se incluyen. De forma predeterminada, los servicios REST envían a la aplicación receptora todos los datos disponibles de cada envío. Introduce los <a href="https://support.kobotoolbox.org/es/glossary.html#nombre-de-columna-de-datos">nombres de pregunta</a> de los campos que quieras incluir y presiona <strong>Enter</strong> o <strong>Tab</strong> para agregar cada campo. Si las preguntas están dentro de grupos, usa los nombres completos de sus campos, incluida la ruta del grupo cuando corresponda.</p> |
| Encabezados HTTP personalizados | Algunas aplicaciones externas requieren información adicional en los encabezados de las solicitudes HTTP para autenticarlas o identificar la integración. Introduce el nombre del encabezado requerido en el campo **Nombre**. Introduce el valor correspondiente en el campo **Valor**. Haz clic en **Agregar encabezado** para incluir más encabezados si es necesario. Sigue las instrucciones de la aplicación receptora. |
| Agregar envoltorio (wrapper) personalizado | <p>Si usas el formato JSON y la aplicación receptora requiere que los datos del envío se inserten en una estructura JSON específica, puedes usar esta opción para personalizar esa estructura.</p><p>Por ejemplo:</p><pre><code>{&#10;  "source": "KoboToolbox",&#10;  "submission": %SUBMISSION%&#10;}</code></pre><p>El marcador de posición <code>%SUBMISSION%</code> representa los datos del envío que KoboToolbox transmite.</p><p>Si la aplicación receptora no requiere una estructura JSON específica, puedes dejar esta opción sin configurar.</p> |

<p class="note">
  <strong>Nota:</strong> Al crear un servicio REST, los envíos existentes no se transfieren automáticamente. Por esa conexión solo se transfieren los envíos recibidos después de activar el servicio.
</p>


## Gestionar los servicios REST

Una vez creado, el servicio REST aparece en la lista de servicios registrados en **CONFIGURACIONES > Servicios REST**.

Puedes revisar su configuración y gestionar el servicio según sea necesario.

### Activar o desactivar un servicio REST

Puedes desactivar un servicio REST existente para interrumpir temporalmente la entrega de nuevos envíos a la aplicación receptora.
* Cuando vuelves a activar el servicio, KoboToolbox reanuda la entrega de nuevos envíos.
* Al desactivar y volver a activar un servicio, los envíos recibidos mientras estuvo desactivado no se transfieren automáticamente.

### Actualizar o eliminar un servicio REST

Si hay algún cambio en la URL del endpoint, las credenciales de autenticación o los requisitos de datos de la aplicación receptora, actualiza la configuración del servicio REST.

También puedes eliminar un servicio REST cuando ya no necesites la conexión. Al eliminarlo, los envíos futuros ya no se transferirán por esa conexión. Esto no elimina los envíos que ya se hayan transferido a la aplicación receptora.

### Gestionar los fallos de entrega

Si KoboToolbox no puede entregar un envío al servidor externo, solo reintenta la solicitud automáticamente cuando el servidor devuelve uno de los siguientes errores:
* HTTP 502 (Bad Gateway)
* HTTP 503 (Service Unavailable)
* HTTP 504 (Gateway Timeout)

KoboToolbox realiza hasta tres reintentos automáticos, tras aproximadamente 5, 10 y 20 minutos.

Para cualquier otro error, no hay reintentos automáticos y debes volver a intentar la solicitud fallida manualmente.

Para recibir avisos de fallos de entrega, puedes activar **Recibir notificaciones por correo electrónico** en la configuración del servicio REST.

Si los envíos no llegan a la aplicación receptora:
* Comprueba la URL del endpoint, la configuración de autenticación y el formato de datos requerido.
* Confirma que el servidor externo esté disponible y configurado para aceptar solicitudes entrantes.
