# Transcribir respuestas de audio
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/62ece73ff361da672b4c566c0c95ecd3ab2dfcfc/source/transcription.md" class="reference">24 de noviembre de 2026</a>

<iframe src="https://www.youtube.com/embed/LSIPdToOJnM?si=wTmKz8Q8sRnxHIuU&cc_lang_pref=es&hl=es" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Reproductor de video de YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Las herramientas de procesamiento del lenguaje natural de KoboToolbox incluyen la transcripción automática mediante el reconocimiento automático de voz (ASR). Esta función permite convertir las respuestas de audio en texto para su revisión, [traducción](https://support.kobotoolbox.org/es/translation.html) y [análisis](https://support.kobotoolbox.org/es/qualitative_analysis.html).

Puedes transcribir respuestas de audio de forma individual o procesar varios envíos de forma masiva desde la tabla de datos. Este artículo explica cómo transcribir respuestas de audio de forma manual o automática, revisar las transcripciones completadas y gestionar los límites de uso de la transcripción.

<p class="note">
<strong>Nota:</strong> La transcripción automática no está disponible para <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">todos los idiomas</a>. Si un idioma no es compatible, puedes transcribir las respuestas de audio manualmente.
</p>

## Recolectar respuestas de audio

Antes de transcribir respuestas de audio, debes recolectar datos de audio en tu proyecto.

1. Agrega una pregunta de tipo **Audio** a tu formulario o activa la [grabación de sonido de fondo](https://support.kobotoolbox.org/es/recording-interviews.html#grabar-entrevistas-con-grabaciones-de-audio-de-fondo).
2. Implementa el formulario.
3. Recolecta envíos que contengan grabaciones de audio.

<p class="note">
<strong>Nota:</strong> Para algunos idiomas compatibles, es posible que la transcripción automática no funcione con archivos de audio de más de 50 minutos. Para entrevistas largas, considera usar varias preguntas de tipo Audio en lugar de una sola grabación de sonido de fondo.
</p>

## Transcribir archivos de audio de forma individual

<!-- Verificar las etiquetas en español de KoboToolbox (KPI), en DATOS > Tabla:
- Abrir > Transcripción: «comenzar», «automática», «Manual» (la referencia suministrada es de KoboCollect) y «crear transcripción».
- Menú de la columna de audio y configuración de la transcripción masiva: «Transcribir archivos de audio seleccionados» e «Iniciar transcripción».
- Columna de transcripción y su menú: «Revisar» y «Aprobar todos los seleccionados».
-->

Para transcribir una respuesta de audio de forma individual:

1. Abre tu proyecto y ve a **DATOS > Tabla**.
2. Haz clic en el botón <i class="ti-outline ti-pencil-star"></i> **Abrir** junto a la respuesta de audio que deseas transcribir.
   ![Abrir archivos de audio](images/transcription/open.png)
3. En la ventana **Transcripción**, haz clic en **comenzar**.
    - Selecciona el idioma original de la grabación de audio.
    - Si está disponible, selecciona **automática** para generar la transcripción automáticamente. Selecciona **Manual** para transcribir la grabación por tu cuenta.
    - Si usas la transcripción automática, selecciona la variante regional disponible más cercana a la de la grabación y haz clic en **crear transcripción**.
4. Una vez completada la transcripción, revísala y haz los cambios necesarios.
    - Puedes reproducir el audio desde la esquina superior derecha para comprobar que la transcripción coincide con la grabación.
5. Haz clic en **Guardar**.
6. Cuando termines, haz clic en **REALIZADO**, usa las flechas para pasar a otro envío o ve a la ventana **Traducciones**.

![Transcribir una respuesta de audio](images/transcription/Transcription.png)

Cuando vuelvas a la tabla de datos, la transcripción aparecerá en una columna nueva y podrás [descargarla](https://support.kobotoolbox.org/es/export_download.html) junto con los datos de tu encuesta. Una vez completada la transcripción, puedes [traducirla](https://support.kobotoolbox.org/es/translation.html) a uno o más idiomas, [analizarla](https://support.kobotoolbox.org/es/qualitative_analysis.html) o hacer ambas cosas.

<p class="note">
<strong>Nota:</strong> Debes guardar las transcripciones generadas automáticamente para evitar la pérdida de datos. Si sales de la página sin guardar, es posible que pierdas la transcripción.
</p>

## Transcribir archivos de audio de forma masiva

Puedes transcribir automáticamente las grabaciones de audio de varios envíos a la vez.

Para transcribir respuestas de audio de forma masiva:
1. Abre tu proyecto y ve a **DATOS > Tabla**.
2. Selecciona los envíos que deseas transcribir con las casillas de la izquierda.
3. En la columna que contiene las grabaciones de audio, haz clic en la flecha del encabezado.
4. Haz clic en **Transcribir archivos de audio seleccionados**.
5. Selecciona el idioma y la región.
6. Haz clic en **Iniciar transcripción**.

![Transcribir los archivos seleccionados de forma masiva](images/transcription/Bulk_transcribe_files.png)

La transcripción masiva se ejecuta en segundo plano, por lo que puedes seguir trabajando en otras partes de KoboToolbox mientras se procesan los archivos. Las transcripciones completadas se agregan a una nueva columna en la tabla de datos y se marcan como listas para su revisión.

Si los envíos seleccionados superan tu [cuota de transcripción restante](#limites-de-uso-de-la-transcripcion-automatica), es posible que tengas que seleccionar menos filas antes de iniciar la transcripción masiva.

## Revisar y aprobar transcripciones

Antes de usar las transcripciones generadas automáticamente para el análisis o la traducción, revísalas siempre para confirmar que reflejan con exactitud las grabaciones de audio.

Para revisar y aprobar una de las transcripciones generadas de forma masiva:
1. Haz clic en **Revisar**.
2. Haz los cambios necesarios.
3. Guarda la transcripción y pasa al siguiente envío.

Para aprobar varias transcripciones a la vez:
1. Selecciona los envíos correspondientes con las casillas de la izquierda.
2. En la columna de transcripción, haz clic en la flecha del encabezado.
3. Haz clic en **Aprobar todos los seleccionados**.

![Transcribir varias respuestas a la vez](images/transcription/Bulk_approve_transcripts.png)

## Idiomas compatibles con la transcripción

En KoboToolbox, el reconocimiento automático de voz (ASR) está disponible en los idiomas y variantes regionales compatibles. Google Cloud Compute proporciona esta tecnología y actualmente ofrece transcripción automática en 112 idiomas (con 142 variantes regionales).

<p class="note">
<strong>Nota:</strong> Los archivos de audio solo se envían al servicio externo de transcripción durante el tiempo necesario para procesarlos. El servicio no los almacena después de procesarlos ni los usa para mejorar su funcionamiento.
</p>

Para la transcripción manual, puedes elegir entre unos 7000 idiomas vivos de la lista ISO 639-3 que mantiene SIL International.

<p class="note">
<strong>Nota:</strong> Al transcribir manualmente una respuesta de audio, también debes seleccionar el idioma correcto. De lo contrario, las traducciones automáticas posteriores podrían ser imprecisas.
</p>

Si no encuentras un idioma en la lista, prueba con otra grafía u otro nombre. Los nombres de los idiomas aparecen en inglés. Algunos idiomas también pueden figurar con un nombre alternativo.

<p class="note">
  Para ver la lista completa de idiomas compatibles con la transcripción automática, consulta <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">Idiomas compatibles con la transcripción y la traducción automáticas</a>.
</p>

## Límites de uso de la transcripción automática

Los usuarios del Community Plan (Plan Comunitario) pueden usar hasta **10 minutos de transcripción automática** al mes. La transcripción automática cuenta para este límite independientemente de si los archivos de audio se **procesan de forma individual o masiva**.

Si necesitas más capacidad de transcripción, puedes [subir de categoría de plan](https://www.kobotoolbox.org/pricing/) para obtener una cuota mayor o comprar el [complemento](https://support.kobotoolbox.org/es/account_settings.html#complementos) de procesamiento del lenguaje natural (Paquete NLP). También puedes seguir transcribiendo respuestas de audio manualmente sin límite de uso.

## Resolución de problemas

<details>
    <summary><strong>Los archivos de audio largos no se transcriben</strong></summary>
    Para algunos idiomas compatibles, es posible que la transcripción automática no funcione con archivos de audio de más de 50 minutos.<br><br>
Para entrevistas largas, considera usar varias preguntas de tipo Audio en lugar de una sola grabación de sonido de fondo. Las grabaciones más cortas también pueden ser más fáciles de cargar, gestionar y revisar.<br><br>
Si ya tienes una grabación larga, puedes descargar el archivo de audio, dividirlo en archivos más cortos y volver a cargarlos en KoboToolbox para su transcripción.
</details>
