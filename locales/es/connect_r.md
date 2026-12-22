# Conectar los datos de KoboToolbox a R
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/1a7e02c910ac50210c0e7d01a93cbedb2925e5ce/source/connect_r.md" class="reference">19 de noviembre de 2026</a>

R es un lenguaje de programación de código abierto muy utilizado para el análisis estadístico, el procesamiento y la visualización de datos. Puedes conectar R a KoboToolbox mediante su [interfaz de programación de aplicaciones (API)](https://support.kobotoolbox.org/es/api.html) para recuperar datos de proyectos sin descargar archivos manualmente.

Hay varias formas de conectar KoboToolbox a R. Puedes enviar solicitudes directamente a la API con paquetes de R como `httr` y `jsonlite` o usar paquetes desarrollados por la comunidad que simplifican la conexión y la recuperación de datos.

Este artículo explica cómo conectar los datos de KoboToolbox a R tanto con solicitudes directas a la API como con paquetes de R desarrollados por la comunidad. También explica cómo recuperar y actualizar los datos de un proyecto.

## Usar la API de KoboToolbox en R

La API de KoboToolbox permite que aplicaciones externas, entre ellas R, accedan a los datos de los proyectos. Al conectar R a la API, puedes:
* Recuperar los envíos de un proyecto directamente en R para analizarlos.
* Filtrar los envíos según condiciones específicas.
* Combinar los datos de KoboToolbox con otros conjuntos de datos.
* Automatizar la recuperación de datos para informes y análisis periódicos.
* Trabajar con datos de grupos de repetición, formularios multilingües y datos geográficos mediante paquetes de R compatibles.

### Elegir un método de conexión
Hay dos formas principales de conectar R a la API de KoboToolbox:
* **Solicitudes directas a la API:** Usa paquetes de R para enviar solicitudes al endpoint de datos de la API de KoboToolbox y procesar los datos que devuelve en notación de objetos de JavaScript (JSON). Este método ofrece más control sobre la recuperación y el procesamiento de los datos, pero requiere más conocimientos de programación.
* **Paquetes de R desarrollados por la comunidad:** Usa paquetes diseñados específicamente para trabajar con KoboToolbox, como `robotoolbox` o `KoboconnectR`. Estos paquetes ofrecen funciones para conectarte a la API y recuperar datos con menos líneas de código.

Ambos métodos usan el endpoint de datos de la API de KoboToolbox y requieren que tengas los permisos necesarios para acceder a los datos de tu proyecto.

<p class="note">
  Para obtener más información sobre el endpoint de datos de la API de KoboToolbox, consulta <a href="https://support.kobotoolbox.org/es/data_endpoint.html">Usar el endpoint de datos de la API</a>.
</p>

### Preparar la conexión

Para conectar R a KoboToolbox, normalmente necesitarás lo siguiente:
* **Localizador uniforme de recursos (URL) del servidor:** La dirección web del servidor de KoboToolbox donde está alojada tu cuenta.
* **Clave API:** Un token personal de autenticación que permite a R acceder a KoboToolbox a través de la API.
* **Identificador único (UID) del proyecto:** Identifica el proyecto de KoboToolbox al que quieres acceder.

<p class="note">
  Para saber cómo encontrar estos datos, consulta <a href="https://support.kobotoolbox.org/es/api.html">Introducción a la API</a>.
</p>

También necesitarás tener R instalado en tu equipo. Puedes usar R directamente o mediante un entorno de desarrollo integrado como RStudio.

<p class="note">
  <strong>Nota:</strong> Mantén la confidencialidad de tu clave API. Evita incluirla en scripts que puedan compartirse públicamente. Puedes guardar tus credenciales en un archivo <code>.Renviron</code> y acceder a ellas mediante variables de entorno en R.
</p>

## Conectar KoboToolbox a R con solicitudes directas a la API

Puedes recuperar datos de proyectos de KoboToolbox con paquetes de R que permiten enviar solicitudes mediante el protocolo de transferencia de hipertexto (HTTP) y procesar datos en formato JSON.

Por ejemplo:
* `httr` permite que R envíe solicitudes a la API de KoboToolbox.
* `jsonlite` convierte las respuestas JSON en estructuras de datos que R puede procesar.

Este método es útil si quieres tener más control sobre las solicitudes a la API, por ejemplo, sobre la autenticación, el filtrado y la paginación.

### Instalar los paquetes necesarios

Abre R o RStudio e instala los paquetes:
```
install.packages(c("httr", "jsonlite"))
```

Luego, cárgalos en tu sesión de R:

```r
library(httr)
library(jsonlite)
```

### Recuperar los envíos de un proyecto

El endpoint de datos de la API de KoboToolbox permite acceder a los envíos en formato JSON.

El siguiente ejemplo muestra cómo conectarte a un proyecto de KoboToolbox y recuperar sus envíos:

```r
library(httr)
library(jsonlite)

# Configure your connection
api_url <- "https://kf.kobotoolbox.org/api/v2/assets/YOUR_ASSET_UID/data/"
token <- Sys.getenv("KOBOTOOLBOX_TOKEN")

# Send the API request
response <- GET(
  api_url,
  add_headers(Authorization = paste("Token", token)),
  query = list(format = "json")
)

# Check for errors in the API response (no output if successful)
stop_for_status(response)

# Convert the JSON response into R data
data <- fromJSON(
  content(response, as = "text", encoding = "UTF-8")
)

# View the submissions
head(data$results) 
```

Reemplaza `YOUR_ASSET_UID` por el UID de tu proyecto y, si es necesario, actualiza la URL del servidor. El ejemplo obtiene la clave API de una variable de entorno llamada `KOBOTOOLBOX_TOKEN`.

La función `GET()` envía la solicitud a KoboToolbox, mientras que `fromJSON()` convierte la respuesta en datos que R puede procesar.

<p class="note">
  <strong>Nota:</strong> El endpoint de datos usa paginación, así que una sola solicitud podría no devolver todos los envíos. En los servidores públicos de KoboToolbox, el valor predeterminado es de 100 envíos por solicitud, con un máximo de 1000. Para obtener más información, consulta <a href="https://support.kobotoolbox.org/es/data_endpoint.html">Usar el endpoint de datos de la API</a>.
</p>

### Recuperar todos los envíos con paginación

Si el número de envíos de un proyecto supera el límite por solicitud, puedes usar un bucle para recuperar los datos en lotes.

El siguiente ejemplo recupera los envíos hasta que no quedan más páginas:

```r
library(httr)
library(jsonlite)

api_url <- "https://kf.kobotoolbox.org/api/v2/assets/YOUR_ASSET_UID/data/"
token <- Sys.getenv("KOBOTOOLBOX_TOKEN")

start <- 0
limit <- 100
all_submissions <- list()

repeat {
  response <- GET(
    api_url,
    add_headers(Authorization = paste("Token", token)),
    query = list(
      format = "json",
      limit = limit,
      start = start
    )
  )

  stop_for_status(response)

  data <- fromJSON(
    content(response, as = "text", encoding = "UTF-8"),
    simplifyVector = FALSE
  )

  all_submissions <- c(all_submissions, data$results)

  cat("Fetched", length(data$results),
      "records (start =", start, ")\n")

  # Stop when the page is empty or contains fewer records than the limit
  if (n == 0 || n < limit) break

  start <- start + limit
}

cat("Total submissions:", length(all_submissions), "\n")

head(data$results)
```

Este script recupera los envíos en lotes de 100, guarda los resultados en una lista y continúa hasta recuperar todas las páginas disponibles.

Luego puedes procesar los envíos recuperados con funciones de R o con otros paquetes, según lo que necesites para tu análisis.

## Conectar KoboToolbox a R con robotoolbox

[robotoolbox](https://dickoa.gitlab.io/robotoolbox/) es un paquete de R desarrollado por la comunidad para simplificar el acceso a la API de KoboToolbox.

Ofrece funciones que te permiten autenticar solicitudes, recuperar envíos y procesar datos de KoboToolbox sin tener que preparar manualmente las solicitudes a la API ni gestionar la paginación.

El paquete también es compatible con varias funcionalidades específicas de KoboToolbox:
* **Formularios multilingües:** Puedes trabajar con las etiquetas de las preguntas y de las opciones de respuesta en distintos idiomas del formulario.
* **Grupos de repetición:** Puedes recuperar tablas de envíos relacionadas sin perder las relaciones entre ellas.
* **Datos geográficos:** Puedes procesar respuestas de tipo `geopoint` (punto), `geotrace` (línea) y `geoshape` (área) para usarlas con herramientas de análisis espacial y cartografía.
* **Datos adicionales:** Puedes acceder a registros de auditoría y a archivos multimedia adjuntos mediante las funciones que ofrece el paquete para ello.

### Instalar y configurar robotoolbox

Para instalar `robotoolbox`, ejecuta:

```
install.packages("robotoolbox")
```

Carga el paquete y configura tu conexión a KoboToolbox:

```r
library(robotoolbox)

kobo_setup(
  url = "https://kf.kobotoolbox.org",
  token = Sys.getenv("KOBOTOOLBOX_TOKEN")
)
```

Reemplaza la URL del servidor si tu cuenta está alojada en el Servidor con sede en la Unión Europea o en un servidor privado.

El ejemplo obtiene tu clave API de una variable de entorno en lugar de incluirla directamente en el script.

### Recuperar los envíos de un proyecto

Una vez establecida la conexión, puedes consultar la lista de proyectos disponibles para tu cuenta:

```r
kobo_asset_list()
```

Para seleccionar un proyecto específico, usa su UID:

```r
asset <- kobo_asset("YOUR_ASSET_UID")
```

Luego, recupera los envíos:

```r
data <- kobo_data(asset)
```

Si el formulario no tiene grupos de repetición, la función devuelve los envíos en un marco de datos (data frame), una estructura tabular de R. Si el formulario contiene grupos de repetición, devuelve tablas relacionadas mediante el paquete `dm`.

Para ver una muestra de los datos devueltos como marco de datos, usa:

```r
# View the main submissions
head(data)

# View a repeat group
head(data$household_members)
```

El paquete `robotoolbox` gestiona la paginación automáticamente. Así puedes recuperar envíos de proyectos más grandes sin solicitar cada lote manualmente.

### Filtrar envíos

También puedes usar `robotoolbox` para recuperar los envíos que cumplan condiciones específicas.

Por ejemplo, si tu formulario contiene una pregunta llamada `region`, el siguiente código recupera los envíos cuya respuesta es `north`:

```r
filtered_data <- kobo_data(
  asset,
  query = '{"region": "north"}'
)
```

El código aplica el filtro a través de la API antes de recuperar los datos.

<p class="note">
  Para obtener más información sobre las funciones disponibles, consulta la <a href="https://dickoa.gitlab.io/robotoolbox/">documentación de robotoolbox</a>.
</p>

## Otros paquetes de R para KoboToolbox

Varios paquetes de R desarrollados por la comunidad ofrecen opciones adicionales para recuperar y analizar datos de KoboToolbox:
* [KoboconnectR:](https://asitav-sen.github.io/KoboconnectR/) Ofrece funciones para recuperar datos de proyectos de KoboToolbox directamente en R, incluidas opciones para trabajar con los datos de los envíos y las exportaciones.
* [koboloadeR:](https://unhcr.github.io/koboloadeR/docs/) La Agencia de las Naciones Unidas para los refugiados (ACNUR) desarrolló este paquete para facilitar el procesamiento y el análisis de datos de encuestas. Incluye herramientas para trabajar con grupos de repetición, preparar conjuntos de datos y generar informes estadísticos y visualizaciones.

<p class="note">
  <strong>Nota:</strong> Estos paquetes se desarrollan y mantienen de forma independiente. Sus funcionalidades, requisitos de instalación y compatibilidad pueden cambiar con el tiempo. Consulta la documentación de cada paquete para ver las instrucciones más recientes.
</p>

## Actualizar tus datos en R

Una vez establecida la conexión con la API de KoboToolbox, puedes volver a ejecutar tu script de R para recuperar los datos actualizados del proyecto.

También puedes programar la ejecución de scripts a intervalos regulares para facilitar los análisis e informes periódicos. Por ejemplo, un flujo de trabajo automatizado podría recuperar nuevos envíos a diario, procesar los datos y actualizar un análisis o una visualización.

La frecuencia de actualización depende de cómo esté configurado el script. KoboToolbox no transfiere automáticamente los envíos actualizados a R a través del endpoint de datos.

Para flujos de trabajo más avanzados, puedes usar los filtros de la API para recuperar solo los envíos que cumplan condiciones específicas, en lugar de solicitar el conjunto de datos completo cada vez.
