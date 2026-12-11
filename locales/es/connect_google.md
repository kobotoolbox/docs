# Conectar los datos de KoboToolbox a Google Sheets y Data Studio
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/97316be6a5af1a0e6b8f4620bfff1c7aca8e7378/source/connect_google.md" class="reference">19 de noviembre de 2026</a>

KoboToolbox te permite conectar los datos de tus proyectos a **Google Sheets** y **Data Studio** mediante la [interfaz de programación de aplicaciones (API)](https://support.kobotoolbox.org/es/api.html) de KoboToolbox. Con estas conexiones, puedes obtener los envíos actualizados para analizarlos y crear informes y tableros de control sin tener que descargar manualmente nuevos archivos de datos.

**Google Sheets** es una aplicación de hojas de cálculo que permite organizar y analizar datos. **Data Studio** (antes Looker Studio) es una herramienta de informes que permite crear tableros de control interactivos y visualizaciones.

Puedes conectar KoboToolbox a Google Sheets con un [enlace de exportación sincrónica](https://support.kobotoolbox.org/es/synchronous_exports.html) y luego usar la hoja de cálculo conectada como fuente de datos en Data Studio.

Este artículo explica cómo conectar los datos de KoboToolbox a Google Sheets y Data Studio, actualizar los datos y resolver problemas comunes.

<p class="note">
  <strong>Nota:</strong> El método para Google Sheets que se describe a continuación usa un enlace público de exportación sincrónica y no admite autenticación. Solo es adecuado para proyectos en los que se puedan hacer públicos los datos de los envíos. Para los proyectos privados, usa en su lugar una conexión autenticada, por ejemplo, mediante un script personalizado de Google Apps Script.
</p>

## Preparar la conexión de KoboToolbox a Google Sheets

Antes de conectar KoboToolbox a Google Sheets, necesitas obtener el enlace de exportación sincrónica de tu proyecto y habilitar el acceso público a los envíos.

### Habilitar el acceso público a los envíos

La importación de datos en Google Sheets no admite autenticación, por lo que debes permitir el acceso público a los envíos de tu proyecto de KoboToolbox.

Para habilitar el acceso público:
1. Abre tu proyecto en KoboToolbox y ve a **CONFIGURACIONES > Compartir**.
2. Activa **Cualquier persona puede ver los envíos que se realizan a través de este formulario**.

<!-- Verificar las etiquetas de la ruta «CONFIGURACIONES > Compartir» en la pantalla de configuración del proyecto en KoboToolbox. -->

Esto permite que Google Sheets acceda al enlace de exportación sincrónica sin necesidad de tus credenciales de KoboToolbox.

<p class="note">
  <strong>Nota:</strong> Al activar esta opción, cualquier persona podrá acceder a los envíos de tu proyecto, aunque no pertenezca a tu organización. Usa este método solo si está previsto que tus datos sean públicos. Para más información, consulta <a href="https://support.kobotoolbox.org/es/project_sharing_settings.html">Compartir proyectos con configuraciones a nivel de proyecto</a>.
</p>

### Obtener el enlace de exportación sincrónica

Un enlace de exportación sincrónica permite que las aplicaciones externas obtengan los datos de un proyecto en formato de valores separados por comas (CSV) o de libro de Excel (XLSX) con la configuración de exportación guardada. El enlace no cambia, pero los datos se actualizan cuando la aplicación externa actualiza su conexión.

<p class="note">
  Para generar y obtener tu enlace, sigue las instrucciones de <a href="https://support.kobotoolbox.org/es/synchronous_exports.html">Usar la API para exportaciones sincrónicas</a>.
</p>

Para Google Sheets, usa el enlace de la exportación en CSV, que proporciona los datos de tu proyecto en ese formato.

<p class="note">
  <strong>Nota:</strong> Las exportaciones en CSV no incluyen los datos de los grupos de repetición. Si tu proyecto contiene grupos de repetición, tendrás que usar una exportación en XLSX y otro método de importación para incluir esos datos.
</p>

## Conectar KoboToolbox a Google Sheets

Google Sheets ofrece la función `IMPORTDATA()`, que obtiene datos de un archivo CSV de acceso público. Puedes usar esta función con tu enlace de exportación sincrónica para importar los envíos de KoboToolbox a una hoja de cálculo.

### Importar datos del proyecto a Google Sheets

Para importar tus datos de KoboToolbox de acceso público:
1. Abre [Google Sheets](https://sheets.google.com/) y crea una hoja de cálculo nueva o añade una hoja a una existente.
2. Selecciona la celda **A1**.
3. Escribe la siguiente fórmula y reemplaza `YOUR_EXPORT_URL` por tu enlace de exportación sincrónica: `=IMPORTDATA("YOUR_EXPORT_URL", ";")`
4. Presiona **Enter**.
5. Si aparece el mensaje de advertencia «Warning: Some formulas are trying to send and receive data from external parties», haz clic en **Permitir acceso**.

<!-- Verificar la etiqueta «Permitir acceso» en el aviso de Google Sheets sobre fórmulas que acceden a datos externos. -->

Google Sheets obtendrá los datos en formato CSV de KoboToolbox y llenará la hoja de cálculo con los envíos de tu proyecto.

Después, puedes usar Google Sheets para filtrar, resumir y analizar tus datos o para crear gráficos.

<p class="note">
  <strong>Nota:</strong> Mantén las celdas que rellena <code>IMPORTDATA()</code> libres de otro contenido. Si los valores que ya están en esas celdas impiden que aparezcan los datos importados, Google Sheets puede mostrar un error.
</p>

## Conectar Google Sheets a Data Studio

Cuando tus datos de KoboToolbox estén disponibles en Google Sheets, puedes conectar la hoja de cálculo a **Data Studio** para crear informes y tableros de control interactivos.

Data Studio usa el conector de Google Sheets para obtener los datos de tu hoja de cálculo. No necesitas configurar una conexión independiente con KoboToolbox.

### Añadir Google Sheets como fuente de datos

Para conectar tu hoja de cálculo a Data Studio:
1. Abre [Data Studio](https://datastudio.google.com/) y crea un informe nuevo.
2. En la ventana **Añadir datos al informe**, selecciona **Hojas de cálculo de Google**.
3. Si se te solicita, autoriza el acceso a tu cuenta de Google.
4. Selecciona la hoja de cálculo que contiene tus datos de KoboToolbox.
5. Elige la hoja que contiene los envíos importados.
6. Asegúrate de que esté seleccionada la opción **Usar la primera fila como encabezados**.
7. Haz clic en **Añadir** o **Conectar**, según la interfaz, y añade la fuente de datos a tu informe.

<!-- Verificar en Data Studio las etiquetas «Añadir datos al informe» y «Hojas de cálculo de Google» en la ventana de selección de fuentes, y «Usar la primera fila como encabezados», «Añadir» y «Conectar» en el conector de Google Sheets. -->

Ahora podrás usar los campos de tus envíos de KoboToolbox para crear gráficos, tablas, filtros y otras visualizaciones.

### Crear informes y tableros de control

Una vez conectada la hoja de cálculo, puedes usar Data Studio para crear visualizaciones con tus datos de KoboToolbox.

Por ejemplo, puedes:
* Crear gráficos que muestren tendencias en la recolección de datos.
* Mostrar un resumen estadístico de tus envíos.
* Añadir filtros para explorar los datos por ubicación, fecha u otras variables.
* Combinar datos de varias fuentes en un solo informe.

Puedes personalizar tu informe y compartirlo con otros usuarios según los requisitos de tu organización.

<p class="note">
  <strong>Nota:</strong> Data Studio lee los datos de la hoja de cálculo de Google Sheets que conectaste. Si añades, eliminas o renombras columnas en la hoja de cálculo, es posible que tengas que actualizar los campos de la fuente de datos en Data Studio.
</p>

## Actualizar los datos

Cuando se reciben nuevos envíos en KoboToolbox o se editan o eliminan envíos existentes, Google Sheets debe obtener esos cambios antes de que puedan aparecer en Data Studio.

### Actualizar los datos en Google Sheets

Mientras la hoja de cálculo está abierta, Google Sheets comprueba automáticamente si hay cambios en los datos que obtiene `IMPORTDATA()`. Lo hace aproximadamente cada hora.

Para iniciar una actualización manual:
1. Selecciona la celda que contiene la fórmula `IMPORTDATA()`.
2. Borra la fórmula.
3. Vuelve a escribir la misma fórmula y presiona **Enter**.

Google Sheets volverá a solicitar los datos a KoboToolbox.

<p class="note">
  <strong>Nota:</strong> Las exportaciones sincrónicas de KoboToolbox se guardan en caché durante un máximo de cinco minutos, por lo que es posible que los envíos recientes no aparezcan inmediatamente después de actualizar los datos.
</p>

## Actualizar los datos en Data Studio

Data Studio obtiene periódicamente datos de la hoja de cálculo de Google Sheets conectada, según la configuración de actualización de datos.

Para revisar esta configuración:
1. Abre tu informe en Data Studio.
2. Selecciona **Recurso > Gestionar las fuentes de datos añadidas**.
3. Edita la fuente de datos de Google Sheets.
4. Abre la configuración de **Actualización de datos** y selecciona el intervalo de actualización que prefieras.

<!-- Verificar la ruta «Recurso > Gestionar las fuentes de datos añadidas» en el editor de informes de Data Studio y la etiqueta «Actualización de datos» en la pantalla de edición de la fuente de Google Sheets. -->

También puedes actualizar el informe manualmente con la opción de actualización de Data Studio.

<p class="note">
  <strong>Nota:</strong> Actualizar los datos en Data Studio no hace que Google Sheets vuelva a solicitar datos a KoboToolbox. El informe solo puede mostrar los datos que están disponibles en ese momento en la hoja de cálculo conectada.
</p>

## Conectar proyectos privados de KoboToolbox

Si tu proyecto contiene datos sensibles o privados, no deberías habilitar el acceso público solo para conectarlo a Google Sheets.

La función `IMPORTDATA()` no admite los encabezados de autenticación necesarios para acceder a los endpoints privados de la API de KoboToolbox.

Para los proyectos privados, puedes usar **Google Apps Script** u otra aplicación que admita solicitudes autenticadas a la API. Estas herramientas pueden obtener los datos con tu clave API de KoboToolbox y escribir los resultados en Google Sheets.

Cuando los datos estén disponibles en una hoja de cálculo privada de Google Sheets, puedes conectarla a Data Studio siguiendo los mismos pasos descritos antes.

<p class="note">
  Para más información sobre cómo autenticar las solicitudes a la API y obtener los envíos de tu proyecto, consulta <a href="https://support.kobotoolbox.org/es/api.html">Introducción a la API</a> y <a href="https://support.kobotoolbox.org/es/data_endpoint.html">Usar el endpoint de datos de la API</a>.
</p>

## Resolución de problemas

<details>
  <summary><strong>Google Sheets no puede importar los datos</strong></summary>
  <p>Si Google Sheets muestra un error al usar <code>IMPORTDATA()</code>, comprueba que:</p>
  <ul>
    <li>Estés usando el enlace de exportación sincrónica en CSV.</li>
    <li>Tu proyecto permita el acceso público a los envíos.</li>
    <li>El enlace de exportación sea correcto y accesible.</li>
    <li>Las celdas donde deberían aparecer los datos importados estén vacías.</li>
  </ul>
  <p>Los conjuntos de datos de gran tamaño también pueden superar los límites de importación o procesamiento de Google Sheets.</p>
</details>

<br>

<details>
  <summary><strong>No aparecen los nuevos envíos</strong></summary>
  <p>Si los envíos recientes no aparecen en tu hoja de cálculo:</p>
  <ol>
    <li>Confirma que puedes ver los envíos en tu proyecto de KoboToolbox.</li>
    <li>Comprueba si la configuración de exportación guardada incluye filtros que excluyan esos envíos.</li>
    <li>Da tiempo a que se actualice la caché de la exportación sincrónica y a que la función de importación de Google Sheets obtenga los datos actualizados.</li>
    <li>Vuelve a escribir la fórmula <code>IMPORTDATA()</code> para solicitar los datos de nuevo.</li>
  </ol>
</details>

<br>

<details>
  <summary><strong>Data Studio no muestra los datos actualizados</strong></summary>
  <p>Si tu hoja de cálculo de Google Sheets contiene envíos actualizados, pero estos no aparecen en Data Studio:</p>
  <ol>
    <li>Comprueba la configuración de actualización de datos en Data Studio.</li>
    <li>Actualiza el informe manualmente.</li>
    <li>Confirma que la hoja de cálculo conectada y la hoja seleccionada sean las correctas.</li>
    <li>Si cambió la estructura de tu hoja de cálculo, actualiza los campos de la fuente de datos.</li>
  </ol>
</details>

<br>

<details>
  <summary><strong>Faltan algunos campos o tienen un formato incorrecto</strong></summary>
  <p>Revisa la configuración de exportación guardada en KoboToolbox para asegurarte de que incluye las preguntas necesarias.</p>
  <p>Google Sheets y Data Studio también pueden interpretar de manera diferente algunos campos, como las fechas o los valores numéricos. Revisa el formato de las columnas en Google Sheets y los tipos de campo en Data Studio.</p>
</details>

<br>
