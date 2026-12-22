# Usar el endpoint de datos de la API
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/ad57360b1651a3aa0ef4f4002a4f29787631a47e/source/data_endpoint.md" class="reference">19 de noviembre de 2026</a>

El **endpoint de datos de la interfaz de programación de aplicaciones (API) de KoboToolbox** te permite recuperar los envíos de un proyecto directamente en aplicaciones externas, como R o Python, sin descargar archivos de datos manualmente. Puedes usarlo para filtrar envíos, automatizar la recuperación de datos y conectar los datos de KoboToolbox con otras herramientas para analizarlos y generar informes.

Este artículo explica qué es el endpoint de datos y cómo acceder a los envíos de un proyecto, autenticar las solicitudes a la API y usar la paginación y los filtros. También explica cómo conectar los datos de KoboToolbox a R y automatizar la recuperación de datos.

<p class="note">
  Si prefieres conectar aplicaciones externas a archivos listos para usar, ya sean de valores separados por comas (CSV) o de Excel (XLSX), sin escribir scripts personalizados, consulta <a href="https://support.kobotoolbox.org/es/synchronous_exports.html" class="reference">Usar la API para exportaciones sincrónicas</a>.
</p>

## Qué es el endpoint de datos

El endpoint de datos forma parte de la **API** de KoboToolbox. Proporciona acceso directo a los envíos de un proyecto en **notación de objetos de JavaScript (JSON)**, un formato de datos estructurado que se usa habitualmente en aplicaciones de software.

A diferencia de las <a href="https://support.kobotoolbox.org/es/synchronous_exports.html" class="reference">exportaciones sincrónicas</a>, que usan la configuración de exportación guardada para generar archivos CSV o XLSX, el endpoint de datos ofrece un acceso más flexible a los envíos individuales. Puedes personalizar las solicitudes y controlar qué datos se recuperan.

El endpoint de datos devuelve los <a href="https://support.kobotoolbox.org/es/glossary.html#nombre-de-columna-de-datos" class="reference">nombres de pregunta</a> y los <a href="https://support.kobotoolbox.org/es/glossary.html#valor-xml" class="reference">nombres de opción</a> en lugar de sus etiquetas. Si necesitas que los datos exportados incluyan las etiquetas de las preguntas y las opciones, usa las exportaciones sincrónicas.

El endpoint de datos resulta especialmente útil para:

- Recuperar envíos directamente en programas de análisis estadístico, como R o Python.
- Filtrar envíos según condiciones específicas.
- Automatizar la recuperación de datos para análisis e informes periódicos.
- Integrar los datos de KoboToolbox con otros conjuntos de datos o aplicaciones.

Por lo general, para acceder al endpoint de datos necesitas ciertos conocimientos de programación o software que permita conectarse a la API. Algunos paquetes y aplicaciones pueden simplificar este proceso al gestionar automáticamente las solicitudes a la API.

<p class="note">
  Para saber más sobre cómo conectarte a los endpoints de datos con paquetes de R, consulta <a href="https://support.kobotoolbox.org/es/connect_r.html" class="reference">Conectar los datos de KoboToolbox a R</a>.
</p>

## Acceder al endpoint de datos

Para acceder al endpoint de datos, necesitas la **dirección web (URL) del servidor**, el **identificador único (UID) del proyecto** y tu **clave API**.

- **URL del servidor:** La dirección web del servidor de KoboToolbox donde está alojada tu cuenta.
- **UID del proyecto:** El identificador único del proyecto de KoboToolbox al que quieres acceder.
- **Clave API:** Un token personal de autenticación que permite a las aplicaciones externas acceder a tu cuenta de KoboToolbox y a los datos del proyecto.

<p class="note">
  Para saber cómo obtener estos datos, consulta <a href="https://support.kobotoolbox.org/es/api.html" class="reference">Introducción a la API</a>.
</p>

### Encontrar el endpoint de datos de tu proyecto

Cada proyecto de KoboToolbox tiene un endpoint de datos con la siguiente estructura de URL:

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?format=json`

Reemplaza `[server-url]` y `[project-asset-UID]` por la URL de tu servidor de KoboToolbox y el UID del proyecto, respectivamente.

Cuando una aplicación envía una solicitud a este endpoint, KoboToolbox devuelve los datos de los envíos del proyecto en formato JSON.

### Autenticar las solicitudes a la API

KoboToolbox usa la **autenticación** para comprobar que una aplicación tiene permiso para acceder a los datos del proyecto.

Las solicitudes a la API suelen autenticarse mediante una clave API incluida en el encabezado de la solicitud:

`Authorization: Token [your-api-key]`

Reemplaza `[your-api-key]` por tu clave API de KoboToolbox.

Por ejemplo, puedes recuperar envíos ejecutando el siguiente comando `curl` en una terminal:

```bash
curl -H "Authorization: Token YOUR_API_KEY" \
"https://kf.kobotoolbox.org/api/v2/assets/YOUR_PROJECT_UID/data/?format=json"
```

<p class="note">
  <strong>Nota:</strong> Mantén tu clave API en secreto. Evita incluirla directamente en scripts que se compartan públicamente. En los flujos de trabajo automatizados, usa variables de entorno u otros métodos seguros para almacenar las credenciales.
</p>

### Respuesta de la API

Cuando recuperas envíos mediante el endpoint de datos, KoboToolbox devuelve una **respuesta JSON** con los envíos a los que tu cuenta tiene permiso para acceder e información sobre los resultados.

Por ejemplo, una respuesta simplificada para un proyecto con 250 envíos podría verse así:

```json
{
  "count": 250,
  "next": "https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=100",
  "previous": null,
  "results": [
    {
      "_id": 101,
      "age": "35",
      "region": "north"
    }
  ]
}
```

La respuesta incluye:

- `count`: El número total de envíos que cumplen los criterios de la solicitud.
- `next`: La URL para recuperar la siguiente página de envíos.
- `previous`: La URL para recuperar la página anterior, si está disponible.
- `results`: Los envíos que devuelve la API para la solicitud actual.

El campo `results` contiene los datos de los envíos. Los demás campos te ayudan a recorrer los envíos disponibles.

### Paginación

La API de KoboToolbox usa la **paginación** para devolver los envíos en lotes más pequeños en lugar de enviarlos todos en respuesta a una sola solicitud.

En el Servidor Global y en el Servidor con sede en la Unión Europea, la API devuelve:

- **100 envíos por solicitud** de forma predeterminada.
- **Hasta 1000 envíos por solicitud** cuando se especifica un límite mayor.

Si tu proyecto contiene más envíos de los que se devuelven en una sola solicitud, debes recuperar páginas adicionales para acceder al conjunto de datos completo.

### Recuperar envíos por lotes

Puedes controlar qué envíos se devuelven con dos parámetros:

- `limit`: Especifica el número máximo de envíos que devuelve la API por solicitud.
- `start`: Especifica cuántos envíos omite la API antes de devolver los resultados.

Por ejemplo, para recuperar los primeros 100 envíos:

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=0`

Para recuperar los siguientes 100 envíos:

`https://[server-url]/api/v2/assets/[project-asset-UID]/data/?limit=100&start=100`

También puedes usar la URL de `next` que aparece en la respuesta de la API para recuperar el siguiente lote de envíos. Cuando `next` es `null`, no quedan más páginas por recuperar.

<p class="note">
  <strong>Nota:</strong> Algunas aplicaciones y paquetes de programación gestionan la paginación automáticamente, lo que te permite recuperar todos los envíos sin solicitar cada página manualmente.
</p>

## Filtrar envíos

El endpoint de datos te permite recuperar solo los envíos que cumplen condiciones específicas. Esto puede ser útil cuando trabajas con conjuntos de datos grandes o cuando solo necesitas una parte de los datos de tu proyecto.

Por ejemplo, el siguiente filtro recupera los envíos recibidos después del 1 de septiembre de 2026:

```json
{"_submission_time": {"$gt": "2026-09-01T00:00:00"}}
```

En este ejemplo:

- `_submission_time` corresponde a la fecha y hora del envío.
- `$gt` significa «mayor que».
- La fecha marca el punto de corte: el filtro solo recupera los envíos posteriores.

Si tu formulario contiene una pregunta llamada `region`, podrías recuperar los envíos cuya respuesta sea `north` con este filtro:

```json
{"region": "north"}
```

### Aplicar filtros en las solicitudes a la API

Puedes incluir estos filtros en una solicitud a la API mediante el parámetro `query`.

Por ejemplo, el siguiente comando `curl` recupera los envíos de la región norte que se recibieron después de la fecha indicada:

```bash
curl -G \
  -H "Authorization: Token YOUR_API_KEY" \
  --data-urlencode 'query={
    "region": "north",
    "_submission_time": {
      "$gt": "2026-09-01T00:00:00"
    }
  }' \
  "https://kf.kobotoolbox.org/api/v2/assets/YOUR_PROJECT_UID/data/?format=json"
```

La opción `--data-urlencode` garantiza que el filtro tenga el formato correcto en la URL de la solicitud.

<p class="note">
  <strong>Nota:</strong> Los filtros usan los nombres de pregunta y de opción, no las etiquetas que aparecen en el formulario. Si necesitas opciones de filtrado más avanzadas, consulta la documentación de la API de tu servidor de KoboToolbox.
</p>

## Automatizar la recuperación de datos

El endpoint de datos permite que las aplicaciones externas recuperen los datos actualizados del proyecto sin descargar archivos nuevos manualmente.

Puedes configurar scripts o aplicaciones para que se ejecuten a diario, cada semana o con otra frecuencia regular, de modo que recuperen envíos nuevos y actualicen tus análisis.

Por ejemplo, un flujo de trabajo automatizado podría:

1. Conectarse a tu proyecto de KoboToolbox mediante la API.
2. Recuperar los envíos añadidos desde la última actualización.
3. Procesar los datos con R o Python.
4. Actualizar un informe o un conjunto de datos que se use para el análisis.

Puedes usar filtros para recuperar solo los envíos nuevos y reducir así la cantidad de datos que se transfieren con cada solicitud.

La frecuencia de las actualizaciones depende de la configuración de tu aplicación externa o de tu script. El endpoint de datos no transfiere automáticamente los envíos nuevos a las aplicaciones conectadas.

<p class="note">
  <strong>Nota:</strong> Al automatizar la recuperación de datos, asegúrate de que tu script gestione la paginación, los errores de conexión y la autenticación de forma segura. Si necesitas detectar cambios en los envíos existentes, considera cómo identificará tu flujo de trabajo tanto los envíos editados como los recién añadidos.
</p>

## Documentación adicional de la API

La API de KoboToolbox ofrece funcionalidades adicionales para trabajar con los datos de los proyectos, como aplicar filtros avanzados, ordenar los datos y seleccionar campos específicos. También puedes usar la API para crear e implementar proyectos, gestionar permisos y añadir, editar o eliminar envíos.

Para obtener información detallada sobre los endpoints disponibles, los parámetros y los formatos de respuesta, consulta la documentación interactiva de la API de tu servidor:

- **Servidor Global:** <a href="https://kf.kobotoolbox.org/api/v2/docs/" class="reference external">https://kf.kobotoolbox.org/api/v2/docs/</a>
- **Servidor con sede en la Unión Europea:** <a href="https://eu.kobotoolbox.org/api/v2/docs/" class="reference external">https://eu.kobotoolbox.org/api/v2/docs/</a>
- **Servidor privado:** `https://[server-url]/api/v2/docs/`

## Resolución de problemas

La siguiente tabla resume los problemas habituales al acceder al endpoint de datos.

| **Problema** | **Posible causa y solución** |
| :--- | :--- |
| Error de autenticación (401) | Es posible que falte tu clave API, que no sea válida o que tenga un formato incorrecto. Comprueba el encabezado de autenticación y la clave API. |
| Acceso denegado (403) | Es posible que tu cuenta no tenga permiso para ver los envíos del proyecto. Comprueba tus permisos en el proyecto. |
| No se encuentra el endpoint (404) | Es posible que la URL del servidor, el UID del proyecto o la ruta del endpoint sean incorrectos. Comprueba la URL y asegúrate de que use la versión correcta de la API. |
| Solo se devuelven algunos envíos | La API usa paginación. Revisa el campo `next` y recupera las páginas adicionales. |
| Valores inesperados en los envíos | El endpoint de datos devuelve los nombres de pregunta y los valores tal como están almacenados, en lugar de las etiquetas que se usan en los archivos exportados. |
| Los envíos nuevos no aparecen en una aplicación externa | Es posible que la aplicación no haya actualizado sus datos. Comprueba con qué frecuencia se envía la solicitud a la API. |
