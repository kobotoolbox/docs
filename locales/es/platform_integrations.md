# Integrar KoboToolbox con otras plataformas
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/48bf9d80cefeb93e19a31d25478e9b0294f34a52/source/platform_integrations.md" class="reference">19 de noviembre de 2026</a>

Puedes conectar KoboToolbox con aplicaciones externas mediante la <a href="https://support.kobotoolbox.org/es/api.html" class="reference">interfaz de programación de aplicaciones (API)</a>, los <a href="https://support.kobotoolbox.org/es/rest_services.html" class="reference">Servicios REST</a> o integraciones de terceros ya disponibles. Estas conexiones te permiten compartir datos de tus proyectos, automatizar flujos de trabajo y reducir la entrada manual de datos.

Este artículo presenta varias plataformas que ya se integran con KoboToolbox. Describe las funcionalidades de cada integración y explica cómo empezar a usarla.

| **Plataforma** | **Descripción** |
| :--- | :--- |
| **monday.com** | Crea tareas automáticamente y da seguimiento a las actividades del proyecto a partir de los envíos de KoboToolbox. |
| **OpenFn** | Automatiza el procesamiento de datos y transfiere los envíos de KoboToolbox a otros sistemas, como DHIS2. |
| **QGIS** | Importa envíos de KoboToolbox como capas de mapa para visualizar y analizar datos geográficos. |
| **TolaData** | Importa datos de KoboToolbox para dar seguimiento a los indicadores del proyecto, monitorear los resultados y crear informes. |
| **n8n** | Conecta KoboToolbox con otras aplicaciones para automatizar transferencias de datos, notificaciones y flujos de trabajo. |
| **OpenSPP** | Importa envíos de KoboToolbox para gestionar la información de las personas beneficiarias y los registros de los programas de protección social. |
| **DevResults** | Importa datos de KoboToolbox a herramientas de monitoreo y evaluación para dar seguimiento a los indicadores e informar sobre los resultados. |

## Integración de KoboToolbox con monday.com

<a href="https://monday.com/" class="reference external">monday.com</a> es una plataforma de gestión del trabajo que ayuda a los equipos a organizar tareas, gestionar proyectos y dar seguimiento a los flujos de trabajo.

La **integración de KoboToolbox con monday.com** transfiere automáticamente los nuevos envíos a un tablero de monday.com. Así, los equipos pueden dar seguimiento a las actividades de campo y gestionar los datos recolectados junto con otros flujos de trabajo del proyecto.

Con esta integración, puedes:

- Crear automáticamente nuevos elementos en monday.com a partir de los envíos de KoboToolbox.
- Mapear las preguntas de KoboToolbox a las columnas correspondientes del tablero.
- Mapear preguntas en distintos idiomas del formulario a las columnas de monday.com.

<details>
<summary><strong>Conectar KoboToolbox con monday.com</strong></summary>
<br>
La integración está disponible en el <a href="https://monday.com/marketplace" class="reference external">marketplace de aplicaciones de monday.com</a>.
<br><br>
Para configurar la integración:
<ol>
  <li>Instala la <a href="https://monday.com/marketplace/listing/10000284/kobotoolbox" class="reference external">integración de KoboToolbox</a> en monday.com.</li>
  <li>Conecta tu cuenta de KoboToolbox usando la <strong>URL del servidor</strong> y tu <strong>clave API</strong>.</li>
  <li>Selecciona el proyecto de KoboToolbox y el tablero de monday.com que quieras conectar.</li>
  <li>Mapea las preguntas de KoboToolbox a las columnas correspondientes de monday.com.</li>
  <li>Configura los Servicios REST en KoboToolbox para transferir automáticamente los nuevos envíos a monday.com:
    <ul>
      <li>Copia el enlace de integración que se proporciona durante la configuración o que aparece en la descripción de tu tablero de monday.com.</li>
      <li>Abre tu proyecto de KoboToolbox y ve a <strong>CONFIGURACIÓN &gt; Servicios REST &gt; Registrar un Nuevo servicio</strong>.</li>
      <!-- Verificar la etiqueta «CONFIGURACIÓN» en la barra de navegación del proyecto de KoboToolbox. -->
      <li>Pega el enlace de integración en el campo <strong>URL del endpoint</strong>.</li>
      <li>En la sección <strong>Encabezados HTTP personalizados</strong>, ingresa <code>webhook-auth</code> en el campo <strong>Nombre</strong> y tu clave API de KoboToolbox en el campo <strong>Valor</strong>.</li>
      <li>Haz clic en <strong>Guardar</strong> para completar la configuración.</li>
    </ul>
  </li>
</ol>
Una vez configurada la integración, los nuevos envíos se añaden a tu tablero de monday.com según el mapeo de campos que hayas definido. Los cambios en los envíos existentes o en los formularios de KoboToolbox no se reflejan automáticamente en monday.com, y los cambios realizados en monday.com no se envían de vuelta a KoboToolbox.
</details>

<br/>

<p class="note">
  Para saber cómo encontrar la URL de tu servidor y tu clave API, consulta <a href="https://support.kobotoolbox.org/es/api.html" class="reference">Introducción a la API</a>.
</p>

## Integración de KoboToolbox con OpenFn

<a href="https://www.openfn.org/" class="reference external">OpenFn</a> es una plataforma de código abierto para automatizar flujos de trabajo. Conecta aplicaciones y automatiza el procesamiento de datos.

La **integración de KoboToolbox con OpenFn** permite a las organizaciones recuperar, procesar y transferir envíos a otros sistemas para analizarlos y elaborar informes.

Con esta integración, puedes:

- Recuperar envíos de KoboToolbox mediante la API o los Servicios REST.
- Transformar y organizar los datos antes de transferirlos a otras plataformas, como DHIS2.
- Programar flujos de trabajo para recuperar automáticamente envíos nuevos o actualizados.

<details>
<summary><strong>Conectar KoboToolbox con OpenFn</strong></summary>
<br>
La integración usa la API o los Servicios REST de KoboToolbox para transferir los datos del proyecto a OpenFn.
<br><br>
Para configurar la integración:
<ol>
  <li>Crea una cuenta en <a href="https://www.openfn.org" class="reference external">OpenFn</a> y configura un proyecto.</li>
  <li>Crea un flujo de trabajo en OpenFn y selecciona el <a href="https://docs.openfn.org/adaptors/kobotoolbox" class="reference external">adaptador de KoboToolbox</a>.</li>
  <li>Configura la conexión usando la URL de tu servidor de KoboToolbox y las credenciales de tu cuenta.</li>
  <li>Selecciona el formulario de KoboToolbox del que quieras recuperar los envíos.</li>
  <li>Configura el flujo de trabajo para procesar los envíos y enviar los resultados a tu plataforma de destino.</li>
  <li>Prueba el flujo de trabajo y configura cómo se ejecutará automáticamente.</li>
</ol>
También puedes usar los Servicios REST de KoboToolbox para transferir los nuevos envíos directamente a un flujo de trabajo de OpenFn.
</details>

<br/>

<p class="note">
  Para obtener más información, consulta <a href="https://docs.openfn.org/adaptors/kobotoolbox" class="reference external">Conectar KoboToolbox con OpenFn</a> y <a href="https://docs.openfn.org/documentation/kobo-to-dhis2" class="reference external">Crear un flujo de trabajo de KoboToolbox a DHIS2</a>.
</p>

## Integración de KoboToolbox con QGIS

<a href="https://www.qgis.org/" class="reference external">QGIS</a> es un sistema de información geográfica (SIG) de código abierto que se usa para visualizar, analizar y gestionar datos geográficos.

Varios <a href="https://plugins.qgis.org/search/?q=kobotoolbox" class="reference external">complementos</a> de QGIS te permiten importar envíos de KoboToolbox como capas de mapa. El complemento <a href="https://plugins.qgis.org/plugins/connect_kobo/" class="reference external">Connector for Kobo</a> ofrece las siguientes funcionalidades:

- Importar envíos de KoboToolbox como capas de mapa en formato GeoJSON.
- Explorar los proyectos disponibles, consultar el número de envíos y buscar formularios.
- Detectar automáticamente datos geográficos, incluidos distintos tipos de geometría.
- Dividir las capas de mapa según los valores de los atributos.

<details>
<summary><strong>Conectar KoboToolbox con QGIS</strong></summary>
<br>
La integración está disponible en el <a href="https://plugins.qgis.org/plugins/" class="reference external">repositorio de complementos de QGIS</a>.
<br><br>
Para configurar la integración:
<!-- Verificar las etiquetas en español de «Plugins > Manage and Install Plugins» en el menú de QGIS y de «Get Data» en la pantalla de Connector for Kobo. -->
<ol>
  <li>Abre QGIS y ve a <strong>Plugins &gt; Manage and Install Plugins</strong>.</li>
  <li>Busca <strong>Connector for Kobo</strong> e instala el complemento.</li>
  <li>Abre el complemento y selecciona <strong>Get Data</strong>.</li>
  <li>Conéctate a tu cuenta de KoboToolbox: selecciona tu servidor e ingresa tus credenciales.</li>
  <li>Busca y selecciona el formulario de KoboToolbox que quieras importar.</li>
  <li>Descarga los envíos como una capa de mapa en formato GeoJSON.</li>
</ol>
</details>

<br/>

<p class="note">
  Para obtener más información, consulta <a href="https://plugins.qgis.org/plugins/connect_kobo/" class="reference external">Connector for Kobo en el repositorio de complementos de QGIS</a>.
</p>

## Integración de KoboToolbox con TolaData

<a href="https://www.toladata.com/" class="reference external">TolaData</a> es una plataforma de monitoreo y evaluación (M&E) que ayuda a las organizaciones a dar seguimiento a los indicadores de sus proyectos, analizar los resultados y gestionar la elaboración de informes.

La **integración de KoboToolbox con TolaData** te permite importar los datos recolectados para el monitoreo y la elaboración de informes.

Con esta integración, puedes:

- Importar envíos de KoboToolbox y vincularlos con los indicadores del proyecto y los marcos de resultados.
- Configurar la actualización automática de datos con la función **Auto-Pull** de TolaData.
- Crear tableros de control e informes para monitorear el desempeño y los resultados del proyecto.

<details>
<summary><strong>Conectar KoboToolbox con TolaData</strong></summary>
<br>
La integración usa la API de KoboToolbox para recuperar los datos del proyecto.
<br><br>
Para configurar la integración:
<ol>
  <li>Accede a tu cuenta de TolaData y configura la conexión con KoboToolbox usando la <strong>URL del servidor</strong> y tu <strong>clave API</strong>.</li>
  <li>Selecciona los proyectos o formularios de KoboToolbox que quieras importar.</li>
  <li>Importa los datos de los envíos a TolaData.</li>
  <li>Vincula los datos importados con los indicadores correspondientes del proyecto.</li>
  <li>Configura reglas de Auto-Pull si quieres que los resultados de los indicadores se actualicen automáticamente a medida que haya nuevos datos.</li>
</ol>
Una vez establecida la conexión, puedes usar los datos de KoboToolbox en las herramientas de monitoreo, análisis y elaboración de informes de TolaData sin tener que exportar e importar archivos manualmente cada vez.
</details>

<br/>

<p class="note">
  Para obtener más información, consulta <a href="https://www.toladata.com/docs/knowledge-base/data-collection-and-management/importing-data-from-kobo-toolbox/" class="reference external">Importar datos de KoboToolbox</a>.
</p>

## Integración de KoboToolbox con n8n

<a href="https://n8n.io/" class="reference external">n8n</a> es una plataforma de automatización de flujos de trabajo que conecta aplicaciones y automatiza tareas.

La <a href="https://n8n.io/integrations/kobotoolbox/" class="reference external">integración de KoboToolbox</a> con n8n te permite automatizar la transferencia de datos, las notificaciones y la elaboración de informes entre aplicaciones.

Con esta integración, puedes:

- Recuperar automáticamente formularios y envíos de KoboToolbox.
- Enviar los datos recolectados a otras aplicaciones, como Google Sheets, Airtable o Slack.
- Iniciar flujos de trabajo cuando se reciban nuevos envíos.
- Gestionar archivos y estados de validación de los envíos.
- Dar formato a los datos y transformarlos para usarlos en otras plataformas.

<details>
<summary><strong>Conectar KoboToolbox con n8n</strong></summary>
<br>
La integración está disponible en n8n a través del <a href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.kobotoolbox" class="reference external">nodo integrado de KoboToolbox</a>.
<br><br>
Para configurar la integración:
<ol>
  <li>Crea una cuenta en n8n y configura un nuevo flujo de trabajo.</li>
  <li>Añade el nodo <strong>KoboToolbox</strong> a tu flujo de trabajo.</li>
  <li>Configura tus credenciales de KoboToolbox con la URL del servidor y el token de API.</li>
  <li>Selecciona la acción de KoboToolbox que quieras realizar, como recuperar formularios o envíos.</li>
  <li>Añade nodos de otras aplicaciones para definir cómo se deben procesar o transferir los datos recolectados.</li>
  <li>Prueba el flujo de trabajo y configúralo para que se ejecute automáticamente.</li>
</ol>
Una vez configurado el flujo de trabajo, n8n puede recuperar y procesar automáticamente los datos de KoboToolbox según la configuración que hayas definido.
</details>

<br/>

<p class="note">
  Para obtener más información, consulta las <a href="https://n8n.io/integrations/kobotoolbox/" class="reference external">integraciones de KoboToolbox en n8n</a> y la <a href="https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.kobotoolbox/" class="reference external">documentación del nodo de KoboToolbox</a>.
</p>

## Integración de KoboToolbox con DevResults

<a href="https://www.devresults.com/" class="reference external">DevResults</a> es una plataforma de monitoreo y evaluación (M&E) que ayuda a las organizaciones a gestionar los datos de sus proyectos, dar seguimiento a los indicadores e informar sobre los resultados.

La <a href="https://help.devresults.com/help/kobo-toolbox-integration" class="reference external">integración de KoboToolbox</a> con DevResults te permite importar envíos de encuestas a tablas de datos para el monitoreo y la elaboración de informes.

Con esta integración, puedes:

- Importar envíos de KoboToolbox y seleccionar qué campos del formulario incluir.
- Actualizar las tablas de datos manualmente o configurar importaciones automáticas mediante los Servicios REST de KoboToolbox.
- Vincular los datos recolectados con los indicadores del proyecto, las ubicaciones geográficas y las categorías de desagregación.

<details>
<summary><strong>Conectar KoboToolbox con DevResults</strong></summary>
<br>
La integración usa la API de KoboToolbox para recuperar los datos del proyecto. El propietario del sitio de DevResults debe habilitar primero la integración de KoboToolbox en <strong>Administration &gt; Settings</strong>.
<!-- Verificar las etiquetas en español de DevResults en la configuración de la integración («Administration > Settings») y en la creación de tablas de datos («Program Info > Data Tables», «New Data Table», «Import from KoboToolbox» y «Create Data Table»). -->
<br><br>
Para configurar la integración:
<ol>
  <li>Abre DevResults y ve a <strong>Program Info &gt; Data Tables</strong>.</li>
  <li>Haz clic en <strong>New Data Table</strong> y selecciona <strong>Import from KoboToolbox</strong>.</li>
  <li>Ingresa el nombre de tu servidor de KoboToolbox, el identificador del proyecto (Asset ID) y las credenciales de tu cuenta o tu clave API.</li>
  <li>Selecciona los campos del formulario que quieras importar y configura las columnas correspondientes en la tabla de datos.</li>
  <li>Haz clic en <strong>Create Data Table</strong> para completar la configuración e importar tus datos.</li>
  <li>Para habilitar las actualizaciones automáticas, crea una clave API en DevResults y configura un servicio REST en KoboToolbox con la URL del webhook de la tabla de datos y esa clave API.</li>
</ol>
</details>

<br/>

<p class="note">
  Para obtener más información, consulta <a href="https://help.devresults.com/help/kobo-toolbox-integration" class="reference external">Importar datos de KoboToolbox</a>.
</p>

## Integración de KoboToolbox con OpenSPP

<a href="https://openspp.org/en/" class="reference external">OpenSPP</a> es una plataforma de código abierto para la protección social. Ayuda a las organizaciones a gestionar los registros de personas beneficiarias y los programas de asistencia social.

La <a href="https://docs.openspp.org/config_guide/event_data/odk_kobo" class="reference external">integración de KoboToolbox con OpenSPP</a> te permite importar envíos de encuestas y vincularlos con los registros de las personas beneficiarias para verificar la información y monitorear los programas.

Con esta integración, puedes:

- Importar automáticamente envíos de KoboToolbox mediante actualizaciones programadas o transferencias directas.
- Mapear las preguntas del formulario a los campos de eventos de OpenSPP y vincular los envíos con las personas ya inscritas mediante identificadores únicos.
- Importar coordenadas geográficas y archivos multimedia adjuntos, como fotos.
- Configurar flujos de aprobación para revisar los registros importados antes de activarlos.

<details>
<summary><strong>Conectar KoboToolbox con OpenSPP</strong></summary>
<br>
La integración usa la API de KoboToolbox para recuperar los datos del proyecto. OpenSPP admite importaciones programadas (Pull Sync) y transferencias directas de envíos (Push Sync).
<br><br>
Para configurar las importaciones programadas desde KoboToolbox:
<!-- Verificar las etiquetas en español de OpenSPP en la pantalla de fuentes de datos externas: «Studio > External Data Sources > Create», «Test Connection» y «Activate». -->
<ol>
  <li>Crea un formulario en KoboToolbox y un tipo de evento con los campos correspondientes en OpenSPP.</li>
  <li>Abre OpenSPP y ve a <strong>Studio &gt; External Data Sources &gt; Create</strong>.</li>
  <li>Selecciona <strong>KoboToolbox</strong> como tipo de fuente e ingresa la URL de tu servidor de KoboToolbox, tu nombre de usuario y tu token de API.</li>
  <li>Ingresa el ID de tu formulario de KoboToolbox, selecciona el tipo de evento correspondiente en OpenSPP y configura el calendario de sincronización.</li>
  <li>Mapea las preguntas de KoboToolbox a los campos correspondientes del evento en OpenSPP.</li>
  <li>Configura un identificador para las personas inscritas a fin de vincular los envíos con los registros existentes o dar de alta a nuevas personas cuando no haya coincidencias.</li>
  <li>Haz clic en <strong>Test Connection</strong> para verificar la configuración y luego en <strong>Activate</strong> para habilitar la sincronización automática.</li>
</ol>
Una vez configurada la integración, OpenSPP recupera automáticamente los nuevos envíos de KoboToolbox según el calendario de sincronización que hayas definido y crea registros de eventos vinculados con las personas inscritas correspondientes.
</details>

<br/>

<p class="note">
  Para obtener más información, consulta <a href="https://docs.openspp.org/config_guide/event_data/odk_kobo" class="reference external">Integración de ODK/KoboToolbox en OpenSPP</a>.
</p>

## Conexión de KoboToolbox con otras aplicaciones

Además de estas integraciones, puedes usar la API de KoboToolbox para conectar los datos de tus proyectos con otras aplicaciones y así analizarlos, elaborar informes y automatizar tareas.

Por ejemplo, puedes:

- Conectar KoboToolbox con <a href="https://support.kobotoolbox.org/es/connect_excel_powerbi.html" class="reference">Microsoft Excel y Power BI</a> para crear informes y tableros de control.
- Conectar KoboToolbox con <a href="https://support.kobotoolbox.org/es/connect_google.html" class="reference">Google Sheets y Data Studio</a> para analizar datos y crear tableros de control interactivos.
- Recuperar los datos del proyecto <a href="https://support.kobotoolbox.org/es/connect_r.html" class="reference">directamente en R</a> o en Python para realizar análisis estadísticos.
- Conectar KoboToolbox con otras aplicaciones mediante <a href="https://pipedream.com/apps/kobotoolbox" class="reference external">Pipedream</a> para automatizar las transferencias de datos y los flujos de trabajo.
- Usar las <a href="https://support.kobotoolbox.org/es/synchronous_exports.html" class="reference">exportaciones sincrónicas</a> para conectar aplicaciones externas a datos en formato CSV o XLSX.
- Configurar los <a href="https://support.kobotoolbox.org/es/rest_services.html" class="reference">Servicios REST</a> para transferir automáticamente los nuevos envíos a sistemas externos.

<p class="note">
  <strong>Nota:</strong> Las integraciones de terceros pueden tener sus propios requisitos de suscripción, permisos y políticas de seguridad de los datos. Revisa los requisitos de cada plataforma antes de conectar tu cuenta de KoboToolbox y asegúrate de que los datos del proyecto solo se compartan con aplicaciones autorizadas.
</p>
