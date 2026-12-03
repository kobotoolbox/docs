# Introducción a la API
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/api.md" class="reference">19 de noviembre de 2026</a>


Una **interfaz de programación de aplicaciones (API)** permite que distintas aplicaciones de software se comuniquen y compartan información. La **API de KoboToolbox** te permite conectar KoboToolbox con herramientas externas y automatizar tareas sin usar la interfaz web.

Por ejemplo, puedes usar la API para obtener automáticamente datos actualizados de un proyecto para tus tableros de control, informes o copias de seguridad, sin tener que descargar archivos manualmente cada vez.

Con la API de KoboToolbox, puedes:

* **Acceder a los datos y descargarlos** en formatos como JSON, CSV o XLSX.
* **Automatizar las exportaciones de datos** para mantener actualizados los tableros de control, los informes y las copias de seguridad.
* **Realizar o editar envíos** desde aplicaciones externas.
* **Crear, implementar o duplicar** proyectos mediante scripts.
* **Gestionar usuarios y permisos de proyectos** mediante herramientas externas.

Este artículo presenta la API de KoboToolbox. Explica cómo encontrar la dirección web (URL) de tu servidor, tu clave de la API y el identificador único (UID) de tu proyecto, cómo exportar datos del proyecto mediante la API y cómo acceder a la documentación avanzada de la API.

## Acceder a tus datos mediante la API

La API de KoboToolbox usa direcciones web llamadas **endpoints de la API** para acceder a información específica o realizar acciones en KoboToolbox.

Hay dos formas principales de acceder a los datos de los envíos mediante la API:

* **Exportaciones sincrónicas:** Te permiten obtener datos del proyecto en formato XLSX o CSV con la [configuración de exportación guardada](https://support.kobotoolbox.org/es/advanced_export.html#guardar-configuracion-de-exportacion) a través del **endpoint de exportaciones**. Este método es más fácil de configurar y es adecuado para la mayoría de los proyectos pequeños y medianos.
* **Endpoint de datos:** Ofrece un acceso más flexible a los datos de los envíos, pero requiere conocimientos técnicos adicionales para gestionar la autenticación y la paginación. Este método es más adecuado para conjuntos de datos grandes o complejos que requieren más control sobre cómo se obtienen los datos.

Para la mayoría de los usuarios, se recomienda empezar con las **exportaciones sincrónicas**.

<p class="note">
    Para más información sobre las exportaciones sincrónicas, consulta <a href="https://support.kobotoolbox.org/es/synchronous_exports.html">Usar la API para exportaciones sincrónicas</a>. Para más información sobre el endpoint de datos, consulta <a href="https://support.kobotoolbox.org/es/data_endpoint.html">Usar el endpoint de datos de la API</a>.
</p>


## Acceder a la API de KoboToolbox

Para acceder al endpoint de datos y a otros endpoints de la API de KoboToolbox, normalmente necesitarás la **URL de tu servidor, tu clave de la API** y el **UID de tu proyecto**. Estos datos permiten que las aplicaciones externas se conecten a tu servidor de KoboToolbox, autentiquen las solicitudes y accedan a los datos de un proyecto específico.

### Obtener la URL del servidor
La **URL del servidor** es la dirección web base de tu servidor de KoboToolbox. Se coloca al inicio de cada solicitud a la API y depende del servidor en el que [creaste tu cuenta](https://support.kobotoolbox.org/es/creating_account.html).

| Servidor | URL |
| :--- | :--- |
| Servidor Global | [kf.kobotoolbox.org](https://kf.kobotoolbox.org/) |
| Servidor con sede en la Unión Europea | [eu.kobotoolbox.org](https://eu.kobotoolbox.org/) |
| Servidor privado | Única para cada organización |

Puedes encontrar la URL del servidor en la barra de direcciones de tu navegador al acceder a tu cuenta de KoboToolbox.

![Obtener la URL del servidor](images/api/server_URL.png)

### Obtener tu Clave de la API
Tu **Clave de la API** es un token personal que funciona como una contraseña y permite que el software acceda a tu cuenta a través de la API. Puede ser necesaria cuando un script, un tablero de control o una aplicación externa requiere autenticación para obtener o enviar datos del proyecto mediante la API.

Hay diferentes formas de obtener tu **Clave de la API**.

**Método 1:**

1. Haz clic en el icono de tu perfil en la esquina superior derecha.
2. Selecciona **Configuración de la cuenta**.
3. Ve a la ventana **Seguridad**.
4. Tu Clave de la API está oculta de forma predeterminada. Haz clic en **Mostrar** para verla.

![Mostrar la Clave de la API](images/api/key.png)

**Método 2:**

En tu navegador web, ve a `https://[server-url]/token/?format=json`. Asegúrate de reemplazar `[server-url]` por la URL de tu servidor.

**Método 3:**

En la terminal, usa el siguiente comando curl:

`curl -u username:password "https:/[server-url]/token/?format=json"`

Asegúrate de reemplazar `[server-url]` por la URL de tu servidor.

### Regenerar tu clave de la API

Si tu clave de la API se comparte, se hace pública o se ve comprometida de alguna otra forma, deberías regenerarla de inmediato para evitar el acceso no autorizado a tu cuenta y a tus datos.

Para regenerar tu clave de la API:

1. Haz clic en el icono de tu perfil en la esquina superior derecha.
2. Selecciona **Configuración de la cuenta**.
3. Ve a la ventana **Seguridad**.
4. Junto a **Clave de la API**, haz clic en **Regenerar clave**.

Esto invalidará tu clave actual y generará una nueva. Cualquier aplicación o script que use la clave anterior tendrá que actualizarse con la nueva.

<!-- Verificar los rótulos «Mostrar» y «Regenerar clave» en la interfaz web de KoboToolbox, en Configuración de la cuenta > Seguridad. -->

### Obtener el UID del proyecto

El **UID del proyecto** es un código único que identifica un proyecto específico de KoboToolbox y debe incluirse en las llamadas a la API para dirigirlas a ese proyecto.

Puedes encontrar el **UID del proyecto** en la URL de la página de resumen de tu proyecto. Es la cadena de letras y números que aparece después de «forms/» en la URL, como en el siguiente ejemplo:

`https://[server-url]/#/forms/[project asset UID]/summary`.

![Obtener el UID del proyecto](images/api/project_UID.png)

## Documentación avanzada

La documentación de la API en `https://[server-url]/api/v2/docs/` ofrece una interfaz interactiva para los endpoints de la API. Reemplaza la información que antes se presentaba en cada endpoint.

| **Servidor de KoboToolbox** | **Documentación de la API** |
| :--- | :--- |
| Servidor Global | [https://kf.kobotoolbox.org/api/v2/docs/](https://kf.kobotoolbox.org/api/v2/docs/) |
| Servidor con sede en la Unión Europea | [https://eu.kobotoolbox.org/api/v2/docs/](https://eu.kobotoolbox.org/api/v2/docs/) |

Estas páginas de documentación avanzada enumeran todos los endpoints, muestran los parámetros de consulta permitidos, incluyen una barra de búsqueda y muestran ejemplos de respuestas, incluidas las de error. También te permiten probar solicitudes directamente en tu navegador. Usa esta documentación para verificar la autenticación, descubrir funciones y copiar las URL exactas en scripts personalizados.

También puedes descargar el esquema de la documentación de la API en formato YAML desde `https://[server-url]/api/v2/schema/` o en formato JSON desde `https://[server-url]/api/v2/schema/?format=json`.

<p class="note">
    <strong>Nota:</strong> Los endpoints de la API v1 han quedado obsoletos en favor de la API KPI v2, que es más robusta y cuenta con soporte completo. Para más información sobre la migración a KPI v2, consulta <a href="https://support.kobotoolbox.org/es/migrating_api.html">Migración de API v1 a API v2</a>.
</p>

Para ver más ejemplos del uso de la API, consulta esta [publicación del Foro de la comunidad](https://community.kobotoolbox.org/t/kobo-api-examples-using-new-kpi-endpoints/2742).
