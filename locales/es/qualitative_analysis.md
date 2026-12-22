# Analizar datos cualitativos
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/62ece73ff361da672b4c566c0c95ecd3ab2dfcfc/source/qualitative_analysis.md" class="reference">24 de noviembre de 2026</a>

<iframe src="https://www.youtube.com/embed/Ud65hNS_cuo?si=aFfCfExpyn3MZVAs&cc_lang_pref=es&hl=es" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Reproductor de video de YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

El análisis cualitativo ayuda a convertir las respuestas abiertas en resultados claros y utilizables. Esto es especialmente valioso en la investigación y la respuesta a emergencias, donde se puede perder información importante sobre el contexto si se trabaja únicamente con datos cuantitativos.

Con KoboToolbox, puedes analizar las respuestas a preguntas abiertas de **audio o texto** directamente desde la interfaz de usuario. Mediante preguntas de análisis cualitativo, puedes resumir, categorizar y describir cada respuesta, y luego guardar esos resultados como nuevas columnas en tu conjunto de datos. Puedes **analizar los datos manualmente** o **con inteligencia artificial (IA)**.

Este artículo explica cómo crear preguntas de análisis, analizar respuestas de forma manual o con IA, revisar y verificar los resultados, personalizar la configuración de visualización y navegar entre respuestas durante el análisis.

## Requisitos previos para el análisis cualitativo

Antes de usar las funcionalidades de análisis cualitativo, asegúrate de que se cumplan los siguientes requisitos:

- Tu formulario debe incluir al menos una [pregunta de Audio](https://support.kobotoolbox.org/es/photo_audio_video_file.html) o una [pregunta de Texto](https://support.kobotoolbox.org/es/text_questions.html), o bien tener habilitada la [grabación de sonido de fondo](https://support.kobotoolbox.org/es/recording-interviews.html#grabar-entrevistas-con-grabaciones-de-audio-de-fondo).
- Tu proyecto debe incluir al menos un envío con archivos de audio o respuestas de texto.
- Para el **análisis automatizado**, los archivos de audio deben estar primero [transcritos](https://support.kobotoolbox.org/es/transcription.html), ya que el análisis se genera a partir de la transcripción original del audio.
    - Para el **análisis manual**, se recomienda transcribir los archivos de audio antes de comenzar, aunque no es obligatorio.

## Crear preguntas de análisis

Para crear preguntas de análisis cualitativo, abre la interfaz de análisis de tu proyecto:

1. Abre tu proyecto y ve a **DATOS > Tabla**.
2. En la celda de la respuesta de audio o texto que deseas analizar, haz clic en <i class="ti-outline ti-pencil-star"></i> **Abrir**.
3. Abre la ventana **Análisis**.

![Abrir archivo de audio](images/qualitative_analysis/open.png)

Una vez en la ventana **Análisis**, puedes agregar preguntas de análisis para obtener resultados a partir de cada respuesta de audio:

1. Haz clic en **Agregar pregunta**.
2. Selecciona el [tipo de pregunta](#tipos-de-preguntas-de-analisis) de análisis que deseas usar (por ejemplo, **Texto** o **Selección única**).
3. Ingresa una etiqueta para la pregunta de análisis (por ejemplo, «Resumir la respuesta» o «Seleccionar los temas mencionados en la respuesta»).
    - Esta etiqueta se convierte en el nombre de la columna en tu conjunto de datos.
4. Agrega opciones de respuesta si corresponde.

![Agregar pregunta](images/qualitative_analysis/add_question.png)

Cada pregunta de análisis que crees aparecerá en la ventana **Análisis** para las demás respuestas a la misma pregunta de audio.

<p class="note">
<strong>Nota:</strong>
También puedes <a href="#agregar-sugerencias-a-las-preguntas-de-analisis">agregar sugerencias</a> a las preguntas de análisis o a las opciones de respuesta, por ejemplo, para incluir información de un libro de códigos o instrucciones para los codificadores.
</p>

### Tipos de preguntas de análisis

Estos son los tipos de preguntas de análisis disponibles:

| Tipo de pregunta | Descripción |
|:----|:----|
| <i class="k-icon-tag"></i> Etiquetas | Agrega palabras clave o temas para describir la respuesta de audio. |
| <i class="k-icon-qt-text"></i> Texto | Agrega una respuesta de texto libre, como un resumen, notas o una impresión general. |
| <i class="k-icon-qt-number "></i> Número | Registra un número, como la cantidad de veces que se menciona un tema. |
| <i class="k-icon-qt-select-one"></i> Selección única | Selecciona una opción de una lista, como el tema principal o el nivel de satisfacción percibido. |
| <i class="k-icon-qt-select-many"></i> Selección múltiple | Selecciona una o más opciones de una lista, como los temas o las barreras que se mencionan en la respuesta. |
| <i class="k-icon-qt-note"></i> Nota | Agrega instrucciones o etiquetas de sección para organizar el espacio de trabajo de análisis. |

Cada campo que agregues se convierte en una nueva columna en tu conjunto de datos al descargar los datos, excepto los campos de tipo **Nota**.

<p class="note">
<strong>Nota:</strong>
El análisis automatizado no puede usarse con preguntas de análisis de tipo <strong>Etiquetas</strong>. Las etiquetas solo pueden generarse de forma manual.
</p>

### Agregar sugerencias a las preguntas de análisis

Las sugerencias pueden ayudar a que tu análisis sea más coherente, tanto si las respuestas las revisan codificadores humanos como si se generan con IA. Al crear preguntas de análisis, usa sugerencias para explicar cómo debe responderse cada pregunta.

Puedes agregar sugerencias tanto a las preguntas de análisis como a las opciones de respuesta.

Por ejemplo, puedes usar sugerencias para incluir:

- Un libro de códigos completo o un marco de codificación
- Definiciones de etiquetas, categorías o temas
- Ejemplos de cómo aplicar cada opción de respuesta
- Instrucciones para manejar respuestas poco claras o incompletas
- Cualquier orientación que normalmente darías a un codificador humano
- Indicaciones dirigidas a la IA para que genere el análisis

![Agregar sugerencias](images/qualitative_analysis/hints.png)

Las sugerencias pueden ser **especialmente útiles cuando se usa IA**, ya que le proporcionan más contexto sobre cómo interpretar la respuesta de audio y cómo debe estructurarse el análisis.

Las sugerencias no tienen límite de palabras, por lo que puedes incluir instrucciones detalladas cuando sea necesario. Recomendamos que las sugerencias sean claras y específicas para que tanto los miembros del equipo como las herramientas de IA puedan seguirlas fácilmente.

<p class="note">
<strong>Nota:</strong>
Si tus sugerencias son muy largas, como instrucciones detalladas para respuestas generadas con IA, puedes desactivar el botón <strong>Mostrar sugerencias</strong> en la parte superior de la ventana <strong>Análisis</strong> para ocultarlas.
</p>

## Analizar tus datos

Una vez que hayas creado las preguntas de análisis, puedes comenzar a analizar las respuestas de forma manual o usar IA para generar una respuesta:

- **Para el análisis manual:** Ingresa manualmente una respuesta para cada pregunta de análisis.
- **Para el análisis automatizado:** Haz clic en <i class="k-icon-sparkles"></i> **Generar con IA** debajo de cada pregunta de análisis.

Después de generar las respuestas con el análisis automatizado, puedes revisarlas y editarlas si es necesario.

![Generar análisis con IA](images/qualitative_analysis/generate.png)

<p class="note">
<strong>Nota:</strong>
Una respuesta generada con IA incluirá la mención <i class="k-icon-sparkles"></i> <strong>Generado con IA</strong> debajo de la pregunta.
</p>

### Revisar y verificar respuestas

Tanto para el análisis manual como para el generado con IA, puedes revisar cada respuesta y marcarla como verificada. Esto puede ayudar con el control de calidad, ya sea para revisar la codificación de los miembros de un equipo o para confirmar que una respuesta generada con IA es precisa.

Para verificar una respuesta, marca la casilla **Verificado** que aparece debajo. Si dejas la casilla sin marcar, el resultado del análisis se guardará de todas formas, pero los miembros de tu equipo podrán ver que aún no se ha revisado.

![Verificar análisis](images/qualitative_analysis/verify.png)

### Ver y exportar datos de análisis

Cuando termines de analizar tus respuestas, cada campo de análisis se guarda como una nueva columna en tu conjunto de datos. Tu conjunto de datos también incluirá una columna **Verificado** con los valores **Sí** o **No**.

![Tabla de datos](images/qualitative_analysis/data_table.png)

Puedes [exportar](https://support.kobotoolbox.org/es/export_download.html) tus datos con estos campos de análisis para revisarlos más a fondo, sintetizarlos o elaborar informes. Por ejemplo, puedes usar estos campos para hacer un seguimiento de la frecuencia con que aparecen temas específicos en las respuestas de las personas encuestadas o para crear un libro de códigos basado en las **Etiquetas** más frecuentes.

<p class="note">
<strong>Nota:</strong>
Al exportar tus datos, se incluye una columna adicional para indicar la <strong>fuente del análisis</strong>, que muestra si el análisis se completó de forma manual o fue generado con IA.
</p>

### Personalizar la configuración de visualización

De forma predeterminada, el panel de visualización en el lado derecho de la pantalla **Análisis** muestra la grabación de audio (si corresponde), la transcripción o el texto originales, las [traducciones](https://support.kobotoolbox.org/es/translation.html) que se hayan generado y las respuestas a otras preguntas.

Puedes cambiar la visualización para mostrar la información más útil para tu análisis. Por ejemplo, si trabajas en varios idiomas, quizá prefieras ocultar la transcripción original y mostrar solo la traducción.

Para cambiar la visualización:

1. Haz clic en **Configuración de visualización** en la esquina superior derecha.
2. Selecciona la información que deseas mostrar.

![Configuración de visualización](images/qualitative_analysis/display.png)

Puedes elegir mostrar u ocultar:

- La grabación de audio (si corresponde)
- Las respuestas a otras preguntas del formulario
- La transcripción o el texto originales
- Las traducciones de la transcripción

<p class="note">
<strong>Nota:</strong>
Para obtener más información sobre la transcripción y la traducción de respuestas de audio en KoboToolbox, consulta <a href="https://support.kobotoolbox.org/es/transcription.html">Transcribir respuestas de audio</a> y <a href="https://support.kobotoolbox.org/es/translation.html">Traducir respuestas abiertas</a>.
</p>

### Cambiar a otra pregunta o transcripción

Solo puedes analizar una respuesta a la vez, pero puedes moverte fácilmente entre respuestas y preguntas.

Para cambiar al envío siguiente o anterior, usa las flechas a la izquierda del botón **REALIZADO**.

![Cambiar envío](images/qualitative_analysis/switch_submission.png)

Para cambiar a otra pregunta de audio o texto dentro del mismo envío, usa el menú desplegable en la parte superior de la pantalla y selecciona la pregunta que deseas analizar. Podrás agregar **nuevas preguntas de análisis** para esa pregunta.

![Cambiar pregunta](images/qualitative_analysis/switch_question.png)

## Límites de uso para el análisis generado con IA

Los usuarios del Community Plan pueden realizar hasta 25 solicitudes de análisis generado con IA de forma gratuita. Cada clic en <i class="ti ti-sparkles"></i> **Generar con IA** cuenta como una solicitud. Los siguientes límites se aplican a los planes de pago de KoboToolbox:

| Plan | Límites |
|:---|:---|
| Professional | 1000 solicitudes de análisis |
| Teams | 2000 solicitudes de análisis |
| Enterprise | 30 000 solicitudes de análisis |

Si necesitas más solicitudes de análisis generado con IA, puedes [subir de categoría de plan](https://www.kobotoolbox.org/pricing/) a uno con un límite de solicitudes más alto o [adquirir](https://support.kobotoolbox.org/es/account_settings.html#complementos) un **complemento de solicitudes de análisis automático**. Hay complementos para distintas necesidades de análisis de datos, a partir de $15 por 2000 solicitudes adicionales. Siempre puedes seguir usando las funcionalidades de análisis manual sin límite de uso.

## Privacidad de datos y entrenamiento de modelos

Para garantizar la privacidad y la fiabilidad al analizar transcripciones de entrevistas abiertas, KoboToolbox aloja de forma segura un modelo de IA de código abierto (**gpt-oss-120b**) en su propio entorno de servidor, en lugar de enviar datos a un proveedor comercial de IA. Tus datos **nunca se comparten con una empresa externa de IA** y conservas el control total sobre tu información.

Los modelos de código abierto ofrecen mayor transparencia sobre cómo se procesan los datos. Las transcripciones enviadas para su análisis **nunca se usan para entrenar, conservar ni mejorar** el modelo de IA subyacente.

Los proveedores comerciales de IA suelen actualizar sus modelos sin que esas actualizaciones sean visibles para los usuarios. También pueden aplicar filtros que podrían afectar el análisis de temas complejos o sensibles. En comparación, **los modelos de código abierto ofrecen mayor estabilidad y consistencia** a lo largo del ciclo de vida de un proyecto. Esto ayuda a ofrecer una base más neutral y predecible para la investigación cualitativa.

Para garantizar resultados fiables y de alta calidad, hemos [probado ampliamente](https://www.kobo.ngo/publications/can-large-language-models-reliably-code-qualitative-humanitarian-data%3F-a-benchmark-study-against-human-expert-adjudication) nuestras funcionalidades de análisis con IA comparando sus resultados con los de codificadores humanos y con los de más de 40 modelos de IA, entre comerciales y de pesos abiertos.
