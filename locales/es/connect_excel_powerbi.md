# Conectar los datos de KoboToolbox a Microsoft Excel y Power BI
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/8d2eb236f6c7515cc51164d5050a66dcb579e1aa/source/connect_excel_powerbi.md" class="reference">19 de noviembre de 2026</a>


KoboToolbox te permite conectar los datos de tu proyecto directamente a **Microsoft Excel** y **Power BI** mediante la <a href="https://support.kobotoolbox.org/es/api.html" class="reference">interfaz de programación de aplicaciones (API)</a> de KoboToolbox. Así puedes obtener los envíos actualizados para analizarlos y crear informes y tableros de control sin tener que descargar manualmente nuevos archivos de datos.

**Microsoft Excel** es una aplicación de hojas de cálculo para organizar y analizar datos, mientras que **Power BI** es una aplicación de inteligencia empresarial para crear informes interactivos y tableros de control.

Ambas aplicaciones pueden conectarse a KoboToolbox mediante <a href="https://support.kobotoolbox.org/es/synchronous_exports.html" class="reference">enlaces de exportación sincrónica</a>. Una vez establecida la conexión, puedes actualizar los datos para obtener nuevos envíos e incorporar las ediciones y otros cambios realizados en tu proyecto.

Este artículo explica cómo conectar los datos de KoboToolbox a Excel y Power BI, preparar los datos importados, actualizar la conexión y resolver problemas comunes.

<p class="note">
  <strong>Nota:</strong> Los pasos de este artículo están pensados para quienes usan Windows. Power BI Desktop solo está disponible para Windows y las funciones de conexión a datos web que se describen aquí están diseñadas para Excel en Windows. Excel para Mac es compatible con Power Query, pero algunas opciones y funciones de conexión son distintas.
</p>

## Obtener el enlace de exportación sincrónica

Antes de conectar KoboToolbox a Excel o Power BI, necesitas un **enlace de exportación sincrónica** para tu proyecto.

Un enlace de exportación sincrónica permite que las aplicaciones externas obtengan datos del proyecto en formato de valores separados por comas (CSV) o en formato XLSX con la configuración de exportación guardada. El enlace no cambia con el tiempo, pero los datos se actualizan cuando la aplicación externa actualiza la conexión.

<p class="note">
  Para generar y obtener tu enlace, sigue las instrucciones de <a href="https://support.kobotoolbox.org/es/synchronous_exports.html" class="reference">Usar la API para exportaciones sincrónicas</a>.
</p>

## Conectar KoboToolbox a Excel o Power BI

Excel y Power BI usan **Power Query** para conectarse a fuentes de datos externas. El proceso de conexión es similar en ambas aplicaciones, aunque hay diferencias en la forma de acceder a los datos y cargarlos.

### Agregar la fuente de datos

Para conectar tu proyecto de KoboToolbox:

1. Abre Microsoft Excel o Power BI Desktop.
   - En **Excel**, abre un libro en blanco o uno existente.
   - En **Power BI Desktop**, abre un informe en blanco o uno existente.
2. Abre el conector de datos web:
   - En **Excel**, ve a **Datos > Obtener datos > Desde otras fuentes > Desde la web**.
   - En **Power BI**, ve a **Inicio > Obtener datos > Web**.
3. Si se te pide que elijas cómo ingresar la dirección web (URL), selecciona **Básico** en la ventana de conexión web.
4. Pega el enlace de exportación sincrónica que obtuviste de KoboToolbox.
5. Haz clic en **Aceptar**.

![Menú Obtener datos de Power BI con la opción Web seleccionada](images/connect_excel_powerbi/powerbi_get_data_web.png)

### Autenticar la conexión

Si tu proyecto de KoboToolbox es privado, debes autenticar la conexión para acceder a sus datos.

1. En la ventana de autenticación, selecciona **Básica** como método de autenticación.
2. Ingresa tu nombre de usuario y contraseña de KoboToolbox.
3. Selecciona el nivel de URL adecuado para aplicar tus credenciales.
4. Haz clic en **Conectar**.

A continuación, Excel o Power BI se conectará a tu proyecto de KoboToolbox y obtendrá los datos disponibles.

![Caja de diálogo de autenticación para acceder a contenido web](images/connect_excel_powerbi/powerbi_access_web_content.png)

<p class="note">
  <strong>Nota:</strong> Si tu proyecto es público, puedes seleccionar <b>Anónimo</b> en lugar de usar la autenticación básica. Sin embargo, <a href="https://support.kobotoolbox.org/es/project_sharing_settings.html#hacer-publico-tu-proyecto" class="reference">hacer público un proyecto</a> permite que cualquier persona que tenga el enlace correspondiente acceda a sus envíos.
</p>

### Seleccionar y cargar los datos

Una vez establecida la conexión, Excel o Power BI mostrará tus datos en el **Navegador** o en el **Editor de Power Query**, según el formato de exportación y cómo reconozca los datos la aplicación.

Si usas una exportación en formato XLSX, los datos de tu proyecto pueden aparecer en varias tablas u hojas. Si hay grupos de repetición, cada uno se incluye en una hoja separada.

Para preparar los datos:

1. Selecciona la tabla o la hoja que quieras importar. Si está disponible, activa **Seleccionar varios elementos** para importar más de una tabla.
2. Haz clic en **Transformar datos** para abrir el Editor de Power Query.
3. Revisa los datos importados y haz los ajustes necesarios, por ejemplo:
   - Quitar las columnas innecesarias.
   - Cambiar el nombre de las columnas.
   - Cambiar los tipos de datos.
   - Filtrar registros.
   - Expandir las columnas anidadas o convertir los datos estructurados en tablas, si es necesario.
4. Cuando los datos estén listos:
   - En **Excel**, haz clic en **Cerrar y cargar** para cargar los datos en el libro.
   - En **Power BI**, haz clic en **Cerrar y aplicar** para cargar los datos en el informe.

Ahora puedes usar los datos importados para crear tablas, gráficos, informes y tableros de control.

<p class="note">
  <strong>Nota:</strong> Puedes conectar varios proyectos de KoboToolbox a un mismo libro de Excel o a un mismo informe de Power BI. Repite el proceso de conexión con el enlace de exportación sincrónica de cada proyecto.
</p>

## Trabajar con los datos importados

Después de importar tus datos de KoboToolbox, puedes usar las herramientas disponibles en Excel o Power BI para analizar y visualizar tus resultados.

### Trabajar con datos en Excel

Excel te permite organizar los datos importados en tablas y crear resúmenes con tablas dinámicas y gráficos dinámicos.

Si los datos se cargaron en la conexión de Power Query, pero no aparecen en una hoja de cálculo, puedes cargarlos manualmente:

1. Ve a **Datos > Consultas y conexiones**.
2. Haz clic con el botón derecho en la consulta que quieras cargar.
3. Selecciona **Cargar en…**.
4. Elige **Tabla** y selecciona la hoja de cálculo en la que quieras mostrar los datos.
5. Haz clic en **Aceptar**.

También puedes usar tablas dinámicas para resumir los datos de tu proyecto:

1. Ve a la ventana **Insertar**.
2. Selecciona **Tabla dinámica**.
3. Elige **Desde un origen de datos externo**.
4. En la ventana que aparece, selecciona **Elegir conexión**.
5. Selecciona la conexión asociada a la consulta que creaste.
6. Elige dónde quieres colocar la tabla dinámica y haz clic en **Aceptar**.

Usa la sección **Campos de tabla dinámica** para seleccionar las variables que quieras analizar.

<p class="note">
  Para obtener más información sobre cómo crear tablas dinámicas, consulta la <a href="https://support.microsoft.com/en-us/excel" class="reference external">documentación de Microsoft sobre Excel</a>.
</p>

### Trabajar con datos en Power BI

Power BI te permite crear informes interactivos y tableros de control con los datos que importaste de KoboToolbox.

Después de cargar los datos:

1. Abre la vista **Informe**.
2. Selecciona un tipo de visualización, como un gráfico de barras, una tabla o un mapa.
3. Agrega campos de los datos importados de KoboToolbox.
4. Personaliza la visualización según tus necesidades.

![Vista de informe de Power BI con datos de KoboToolbox cargados en la sección Datos](images/connect_excel_powerbi/powerbi_data_loaded.png)

Si tu proyecto incluye varias tablas, por ejemplo, con datos de grupos de repetición, es posible que tengas que establecer relaciones entre ellas antes de combinar sus campos en las visualizaciones.

Para gestionar las relaciones entre tablas, ve a la vista **Modelo** y crea las relaciones con los identificadores adecuados.

## Actualizar los datos

Cuando se reciban nuevos envíos o se editen o eliminen envíos existentes en KoboToolbox, debes **actualizar la conexión** en Excel o Power BI para obtener los datos actualizados.

Al actualizar la conexión, obtienes la exportación más reciente disponible en KoboToolbox sin tener que generar un nuevo enlace de exportación.

### Actualizar los datos en Excel

Para actualizar los datos manualmente:

1. Abre tu libro de Excel.
2. Ve a la ventana **Datos**.
3. Haz clic en **Actualizar todo** para actualizar las consultas conectadas.

Desde las propiedades de conexión, también puedes configurar algunas conexiones de Power Query para que se actualicen al abrir el libro o a intervalos regulares.

### Actualizar los datos en Power BI

Para actualizar los datos manualmente en Power BI Desktop:

1. Abre tu informe de Power BI.
2. Ve a la ventana **Inicio**.
3. Haz clic en **Actualizar**.

Power BI obtendrá los datos más recientes disponibles a través de tu conexión a KoboToolbox.

También puedes **configurar actualizaciones programadas** en el servicio de Power BI después de publicar tu informe. Para configurar las actualizaciones programadas en Power BI:

1. En Power BI Desktop, ve a la ventana **Inicio** y haz clic en **Publicar** para publicar tu informe.
2. Abre el <a href="https://app.powerbi.com" class="reference external">servicio de Power BI</a> e inicia sesión con la misma cuenta que usaste para publicar el informe.
3. Ve a **Áreas de trabajo** y abre el área de trabajo que contiene tu informe publicado.
4. En el área de trabajo, busca el elemento que tenga el mismo nombre que tu informe y que muestre **Modelo semántico** en la columna **Tipo**.
5. Haz clic en el icono **Programar actualización** junto al modelo semántico para abrir su configuración de actualización.
6. Configura las credenciales del origen de datos si es necesario.
7. En **Actualización**, activa la actualización programada, selecciona la frecuencia de actualización y configura las horas que prefieras.
8. Haz clic en **Aplicar** para guardar la configuración.

![Área de trabajo de Power BI con la opción Programar actualización junto a un modelo semántico](images/connect_excel_powerbi/powerbi_schedule_refresh.png)

El número de actualizaciones programadas disponibles depende de tu licencia y de tu capacidad de Power BI. Por ejemplo, Power BI Pro permite hasta ocho actualizaciones programadas al día.

<p class="note">
  <strong>Nota:</strong> Las exportaciones sincrónicas se guardan en caché durante un máximo de cinco minutos, por lo que es posible que los nuevos envíos no aparezcan de inmediato después de actualizar la conexión. Actualizar los datos en Excel o Power BI no permite saltarse ese intervalo.
</p>

## Resolución de problemas

<details>
<summary><strong>No se puede conectar a KoboToolbox</strong></summary>
<br>
Si Excel o Power BI no puede conectarse a tu proyecto, comprueba lo siguiente:
<ul>
  <li>Estás usando el enlace de exportación sincrónica correcto.</li>
  <li>Tu nombre de usuario y tu contraseña de KoboToolbox son correctos.</li>
  <li>Tu cuenta tiene permiso para ver los envíos del proyecto.</li>
  <li>Seleccionaste el método de autenticación adecuado.</li>
</ul>
Si antes te conectaste a KoboToolbox con otra cuenta del mismo servidor, es posible que Excel o Power BI esté usando las credenciales guardadas de esa conexión anterior.
<br><br>
Para actualizar tus credenciales:
<ol>
  <li>Abre <strong>Configuración de origen de datos</strong>:
    <ul>
      <li>En <strong>Excel</strong>, ve a <strong>Datos &gt; Obtener datos &gt; Configuración de origen de datos</strong>.</li>
      <li>En <strong>Power BI Desktop</strong>, ve a <strong>Archivo &gt; Opciones y configuración &gt; Configuración de origen de datos</strong> o a <strong>Inicio &gt; Transformar datos &gt; Configuración de origen de datos</strong>.</li>
    </ul>
  </li>
  <li>Selecciona la conexión de KoboToolbox.</li>
  <li>Haz clic en <strong>Editar permisos</strong> para actualizar las credenciales o en <strong>Borrar permisos</strong> para eliminar las credenciales guardadas.</li>
  <li>Vuelve a conectarte con la cuenta correcta de KoboToolbox.</li>
</ol>
</details>

<br/>

<details>
<summary><strong>No se pueden actualizar los datos</strong></summary>
<br>
Si la conexión funciona al principio, pero falla al actualizarla, estas son algunas causas posibles:
<ul>
  <li><strong>Cambio de credenciales:</strong> Es posible que tu contraseña de KoboToolbox o tu configuración de autenticación hayan cambiado. Actualiza tus credenciales en la configuración de origen de datos.</li>
  <li><strong>Cambios en el formulario:</strong> Es posible que se hayan renombrado o eliminado preguntas y que esto haya afectado la estructura de los datos importados. Abre el Editor de Power Query y revisa los pasos afectados.</li>
  <li><strong>Errores de tipo de datos:</strong> Los cambios en los tipos de pregunta o en los formatos de las columnas importadas pueden causar errores. Revisa y ajusta los tipos de datos de las columnas en Power Query.</li>
  <li><strong>Limitaciones de exportación:</strong> Los proyectos grandes pueden superar el límite de procesamiento de las exportaciones sincrónicas. Considera filtrar los envíos o excluir campos innecesarios en la configuración de exportación guardada.</li>
</ul>
</details>

<br/>

<details>
<summary><strong>Faltan datos de grupos de repetición</strong></summary>
<br>
Si tu proyecto contiene grupos de repetición, pero los datos no aparecen en Excel o Power BI, comprueba que estás usando el enlace de exportación sincrónica en formato XLSX.
<br><br>
Las exportaciones en CSV no incluyen datos de grupos de repetición. Las exportaciones en XLSX incluyen los grupos de repetición en hojas separadas, que debes importar y vincular con los datos principales de los envíos cuando sea necesario.
</details>

<br/>

<details>
<summary><strong>Los datos no se actualizan</strong></summary>
<br>
Si los nuevos envíos no aparecen después de actualizar la conexión:
<ol>
  <li>Confirma que puedes ver los envíos en tu proyecto de KoboToolbox.</li>
  <li>Comprueba si los filtros de tu configuración de exportación guardada excluyen los nuevos envíos.</li>
  <li>Espera al menos cinco minutos para que se actualice la caché de la exportación sincrónica.</li>
  <li>Vuelve a actualizar la conexión en Excel o Power BI.</li>
</ol>
Si usas la actualización programada en Power BI, revisa también el historial de actualizaciones para ver si hay errores y confirma que la programación esté activada.
</details>
