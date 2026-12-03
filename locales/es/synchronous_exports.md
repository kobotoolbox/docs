# Usar la API para exportaciones sincrónicas
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/synchronous_exports.md" class="reference">19 de noviembre de 2026</a>


<iframe src="https://www.youtube.com/embed/qrkLi3VixVs?si=UXE40HQX2jEQrjBs&cc_lang_pref=es&hl=es" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Reproductor de video de YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>


KoboToolbox te permite exportar los datos de un proyecto de dos maneras:
* **Exportaciones estándar:** Permiten [descargar manualmente los datos del proyecto](https://support.kobotoolbox.org/es/export_download.html) en formatos como el de valores separados por comas (CSV) o el de Excel (XLSX). Los archivos reflejan el estado de tus datos en el momento de la descarga y no se actualizan automáticamente.
* **Exportaciones sincrónicas:** Proporcionan un enlace que permite a aplicaciones externas, como Microsoft Power BI, Excel o Google Sheets, obtener automáticamente los datos actualizados del proyecto.

Las exportaciones sincrónicas son útiles para supervisar la recolección de datos mediante **tableros de control**, actualizar **informes periódicos** y mantener al día las **visualizaciones** sin tener que descargar archivos repetidamente.

Este artículo explica cómo generar una exportación con nombre, recuperar el enlace de exportación sincrónica y conectar tus datos a aplicaciones externas mediante autenticación.

## Cómo funcionan las exportaciones sincrónicas

Las exportaciones sincrónicas forman parte de la interfaz de programación de aplicaciones (API) de KoboToolbox. Usan el **endpoint de exportaciones**, un punto de acceso de la API, para obtener los datos del proyecto en formato CSV o XLSX según la configuración de exportación guardada.

Las exportaciones sincrónicas usan la [configuración de exportación guardada](https://support.kobotoolbox.org/es/advanced_export.html#guardar-configuracion-de-exportacion), que te permite elegir entre los nombres y las etiquetas de las preguntas, seleccionar los idiomas del formulario, incluir datos de grupos de repetición y aplicar otras opciones avanzadas de exportación. Cada exportación guardada genera un **enlace de exportación sincrónica** que las aplicaciones externas pueden usar para obtener datos según esa configuración. El enlace no cambia, pero los datos exportados se vuelven a generar automáticamente cuando se solicitan.

El [endpoint de datos](https://support.kobotoolbox.org/es/data_endpoint.html) devuelve los datos sin procesar de los envíos en formato de notación de objetos de JavaScript (JSON) y suele requerir scripts adicionales. En cambio, las exportaciones sincrónicas proporcionan archivos CSV o XLSX listos para usar. Así es más fácil conectar los datos a herramientas de generación de informes y análisis sin necesidad de una configuración avanzada de la API.

<p class="note">
    Para una introducción a la API de KoboToolbox, consulta <a href="https://support.kobotoolbox.org/es/api.html">Introducción a la API</a>.
</p>

## Acceder al enlace de exportación sincrónica

Para usar las exportaciones sincrónicas, primero debes guardar la configuración de exportación y recuperar el enlace de exportación sincrónica correspondiente.

### Generar una exportación con nombre

Para generar exportaciones sincrónicas, primero debes crear una exportación con nombre para tu proyecto siguiendo estos pasos:

1. En tu proyecto de KoboToolbox, ve a la ventana **DATOS > Descargas**.
2. Ajusta la [configuración de exportación](https://support.kobotoolbox.org/es/export_download.html) según sea necesario.
3. Haz clic en **Opciones avanzadas** para [personalizar los datos](https://support.kobotoolbox.org/es/advanced_export.html) que se exportarán.
4. Elige **Guardar selección como...** e ingresa un nombre para tu exportación.
5. Haz clic en **Exportar** para guardar esta configuración.

### Recuperar el enlace de exportación sincrónica

Para recuperar el enlace de exportación sincrónica, necesitarás lo siguiente:

- **UID del proyecto:** Cada proyecto de KoboToolbox tiene un identificador único. Lo encontrarás en la dirección web (URL) del proyecto.
- **URL del servidor:** La URL del servidor que estás usando (`kf.kobotoolbox.org` para el Servidor Global, `eu.kobotoolbox.org` para el Servidor con sede en la Unión Europea o la URL del servidor privado de tu organización).

<p class="note">
    Para obtener más información sobre cómo recuperar la URL del servidor y el UID del proyecto, consulta <a href="https://support.kobotoolbox.org/es/api.html">Introducción a la API</a>.
</p>

Para recuperar el enlace de exportación, sigue estos pasos:

1. Abre una nueva pestaña del navegador.
2. En la siguiente URL, reemplaza los marcadores por la **URL del servidor** y el **UID del proyecto**, respectivamente: `https://[server_url]/api/v2/assets/[project_asset_uid]/export-settings/`.
3. Abre la página web correspondiente a la URL modificada.
4. Desplázate hasta la sección **CURRENT ENDPOINT**. <!-- Verificar la etiqueta en la página export-settings de la API navegable de KoboToolbox. -->
5. Busca la configuración de exportación que corresponda a la exportación con nombre que creaste en la primera etapa.
6. Localiza los enlaces `data_url_csv` y `data_url_xlsx`, que son los enlaces de exportación sincrónica de tu proyecto.
7. Copia el enlace que mejor se adapte a tus necesidades (archivo CSV o XLSX).

![Recuperar el enlace de exportación sincrónica](images/synchronous_exports/export_link.png)

<p class="note">
    <strong>Nota:</strong> Los grupos de repetición se exportan como hojas separadas en archivos de Excel y no se incluyen en las exportaciones CSV. Si tu proyecto contiene grupos de repetición, usa el enlace <code>data_url_xlsx</code>.
</p>

## Conectar tus datos a una aplicación externa

Después de recuperar el enlace de exportación sincrónica, puedes conectar tus datos a la aplicación externa que prefieras. El método para integrar el enlace varía según la aplicación.

Por ejemplo, puedes:
* Conectar KoboToolbox con [Microsoft Excel y Power BI](https://support.kobotoolbox.org/connect_excel_powerbi.html) para crear informes y tableros de control. <!-- Verificar la página equivalente en español de connect_excel_powerbi.html antes de publicar. -->
* Conectar KoboToolbox con [Google Sheets y Data Studio](https://support.kobotoolbox.org/es/connect_google.html) para analizar datos y crear tableros de control interactivos.

### Autenticación

Muchas aplicaciones externas pueden conectarse a tus datos de KoboToolbox. Sin embargo, no todas admiten **solicitudes autenticadas**, es decir, solicitudes que incluyen credenciales (por ejemplo, la clave API o el nombre de usuario y la contraseña) para que el servidor pueda verificar la identidad de quien hace la solicitud. Si la aplicación externa no admite solicitudes autenticadas, solo podrá acceder, mediante un enlace de exportación anónimo, a los recursos para los que se haya habilitado el **acceso público**.

Para conectar tu proyecto sin autenticación (por ejemplo, a Google Sheets), debes asegurarte de que la opción «Cualquier persona puede ver los envíos que se realizan a través de este formulario» esté marcada en **CONFIGURACIÓN > Compartir**.
<!-- Verificar los nombres de esta ruta en la pantalla de configuración del proyecto de KoboToolbox (KPI) en español. -->

<p class="note">
    Para obtener más información sobre cómo compartir proyectos, consulta <a href="https://support.kobotoolbox.org/es/project_sharing_settings.html">Compartir proyectos con configuraciones a nivel de proyecto</a>.
</p>

En proyectos con datos sensibles o privados, la opción «Cualquier persona puede ver los envíos que se realizan a través de este formulario» debería permanecer desmarcada. En estos casos, considera usar únicamente aplicaciones que admitan solicitudes autenticadas.

Al usar aplicaciones que admiten solicitudes autenticadas, como Power BI, se te pedirá que uses la autenticación básica con tu nombre de usuario y tu contraseña o que proporciones un token (también llamado clave API) para acceder a los datos. Tu clave API se encuentra en **Configuración de la cuenta**, en la ventana **Seguridad**.

<p class="note">
    Para obtener más información sobre la clave API, consulta <a href="https://support.kobotoolbox.org/es/api.html">Introducción a la API</a>.
</p>

## Limitaciones

Para mantener la fiabilidad del servidor, las exportaciones sincrónicas tienen las siguientes limitaciones:

- **Intervalo de actualización de datos:** Los datos de las exportaciones sincrónicas se actualizan cada 5 minutos. Las exportaciones que solicites dentro de ese intervalo no incluirán los datos de los nuevos envíos recibidos durante esos 5 minutos.
- **Tiempo de finalización de la exportación:** Las exportaciones deben completarse en un máximo de 120 segundos. Las exportaciones de proyectos con un gran número de envíos o preguntas pueden fallar. Para evitarlo, añade una restricción de consulta en la configuración de exportación para limitar los envíos o excluir las preguntas innecesarias. Consulta esta [publicación del Foro de la comunidad](https://community.kobotoolbox.org/t/how-to-download-data-between-two-dates-from-date-to-date/25569/4) para obtener orientación.

## Resolución de problemas

<details>
  <summary><strong>Las URL de archivos multimedia de exportaciones anteriores ya no funcionan</strong></summary>
Los usuarios que dependen de las URL de archivos multimedia de exportaciones sincrónicas anteriores pueden notar que estos enlaces ya no funcionan desde que <a href="https://support.kobotoolbox.org/es/migrating_api.html">se declaró obsoleta la API v1</a>.
<br><br>
Las URL afectadas usan el formato antiguo:
<code>https://kc.kobotoolbox.org/media/original?media_file=...</code>
<br><br>
Para solucionar este problema, vuelve a crear tus exportaciones sincrónicas con la opción <strong>Incluir URL de archivos multimedia</strong> seleccionada. La nueva exportación incluirá URL de archivos multimedia actualizadas.
</details>
