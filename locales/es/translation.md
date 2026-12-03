# Traducir respuestas abiertas
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/d78ac63e3e14551fec139b2425b3d48ebae52b1a/source/translation.md" class="reference">24 de noviembre de 2026</a>

<iframe src="https://www.youtube.com/embed/Tjr6xHsoOlg?si=qvDHOuFpJXliBKu-&cc_lang_pref=es&hl=es" style="width: 100%; aspect-ratio: 16 / 9; height: auto; border: 0;" title="Reproductor de video de YouTube" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

Las herramientas de procesamiento del lenguaje natural de KoboToolbox incluyen la traducción automática (TA). Con esta función puedes traducir a otros idiomas transcripciones de audio completas y respuestas a preguntas de texto para su revisión y análisis.

Puedes traducir **transcripciones de audio o respuestas de texto** de forma individual o procesar varios envíos de forma masiva desde la tabla de datos. Este artículo explica cómo traducir texto de forma manual o automática, revisar las traducciones completadas y gestionar los límites de uso de la traducción.

<p class="note">
<strong>Nota:</strong> La traducción automática no está disponible para <a href="#idiomas-compatibles-con-la-traduccion">todos los idiomas</a>. Para los idiomas no compatibles, puedes agregar traducciones manualmente.
</p>

## Traducir transcripciones o respuestas de texto de forma individual

Para traducir respuestas abiertas, tu proyecto debe contener al menos uno de estos tipos de respuestas:
- Respuestas de audio con [transcripciones](https://support.kobotoolbox.org/es/transcription.html) completas.
- Respuestas escritas recolectadas mediante una **pregunta de tipo Texto**.

Para traducir una respuesta abierta:
1. Abre tu proyecto y ve a **DATOS > Tabla**.
2. Haz clic en <i class="ti-outline ti-pencil-star"></i> **Abrir** junto a la respuesta de audio o de texto que quieras traducir.
   ![Ventana Traducciones](images/translation/open.png)
3. Ve a la ventana **Traducciones** y haz clic en **comenzar**.
    - Para las preguntas de tipo Texto, selecciona el idioma original de la respuesta.
    - Selecciona el idioma al que quieres traducir la respuesta.
    - Si está disponible, selecciona **automática** para generar la traducción. Selecciona **Manual** para traducir la transcripción por tu cuenta.
    - Si usas la traducción automática, haz clic en **crear traducción**.
4. Revisa la traducción completada y haz las correcciones necesarias.
    - Usa la transcripción original y la grabación de audio para comprobar la traducción cuando sea necesario.
5. Haz clic en **Guardar**.
6. Cuando termines, haz clic en <i class="ti-outline ti-plust"></i> **nueva traducción** para agregar otra traducción, usa las flechas para pasar a otro envío o haz clic en **REALIZADO** para volver a la tabla de datos.

Cuando vuelvas a la tabla de datos, la traducción aparecerá en una nueva columna y podrás [descargarla](https://support.kobotoolbox.org/es/export_download.html) junto con los datos de tu encuesta. Puedes agregar varias traducciones a una misma transcripción.

<p class="note">
<strong>Nota:</strong> Debes guardar las traducciones generadas automáticamente para evitar la pérdida de datos. Si sales de la página sin guardar, podrías perder la traducción.
</p>

## Traducir respuestas de forma masiva

Puedes traducir automáticamente varias transcripciones de audio a la vez desde la tabla de datos.

<p class="note">
<strong>Nota:</strong> La traducción masiva no está disponible actualmente para las respuestas de texto, pero esta función estará disponible en una futura actualización.
</p>

Para traducir transcripciones de audio de forma masiva:
1. Abre tu proyecto y ve a **DATOS > Tabla**.
2. Selecciona los envíos que quieras traducir con las casillas de la izquierda.
3. En la columna que contiene las transcripciones, haz clic en la flecha del encabezado de la columna.
4. Selecciona **Traducir transcripciones seleccionadas**.
5. Busca y selecciona el idioma de destino.
6. Haz clic en **Crear traducción**.

![Seleccionar «Traducir transcripciones seleccionadas»](images/translation/bulk.png)

La traducción masiva se ejecuta en segundo plano, así que puedes seguir trabajando en otras partes de KoboToolbox mientras se procesan las traducciones. Las traducciones completadas se agregan a una nueva columna en la tabla de datos y se marcan como listas para su revisión.

Si las respuestas seleccionadas superan tu [cuota de traducción restante](#limites-de-uso-de-la-traduccion-automatica), es posible que tengas que seleccionar menos filas antes de iniciar la traducción masiva.

## Revisar y aprobar traducciones

Revisa siempre las traducciones generadas automáticamente antes de usarlas para el análisis.

Para revisar y aprobar una de las traducciones generadas de forma masiva:
1. Haz clic en **Revisar**.
2. Haz las correcciones necesarias.
3. Guarda la traducción y pasa al siguiente envío.

Para aprobar varias traducciones a la vez:
1. Selecciona los envíos correspondientes con las casillas de la izquierda.
2. En la columna de traducción, haz clic en la flecha del encabezado de la columna.
3. Haz clic en **Aprobar todos los seleccionados**.

![Aprobar las transcripciones seleccionadas](images/translation/approve_translation.png)

## Idiomas compatibles con la traducción

KoboToolbox ofrece traducción automática (TA) en los idiomas compatibles. Esta función la proporciona Google Cloud Compute, que actualmente ofrece traducción automática en 129 idiomas.

<p class="note">
<strong>Nota:</strong> El texto solo se envía al servicio externo de traducción durante el tiempo necesario para procesarlo. El servicio no lo almacena después de procesarlo ni lo utiliza para mejorar su funcionamiento.
</p>

Para la traducción manual, puedes elegir entre aproximadamente 7000 idiomas vivos de la lista ISO 639-3, mantenida por SIL International.

Al traducir una transcripción de audio, asegúrate de que se haya seleccionado el idioma original correcto al transcribir el audio. Si el idioma de la transcripción no coincide con el idioma seleccionado, las traducciones automáticas pueden ser imprecisas.

Si no encuentras un idioma en la lista, prueba a buscarlo con otra grafía u otro nombre. Los nombres de los idiomas aparecen en inglés. Algunos idiomas también pueden figurar con un nombre alternativo.

<p class="note">Para ver la lista completa de idiomas compatibles con la traducción automática, consulta <a href="https://docs.google.com/spreadsheets/d/1_QDcORZd9qXgfq1OBb61U6ondYfjwmHXOv4XZPjxVVw/edit?usp=sharing">Idiomas compatibles con la transcripción y la traducción automáticas.</a>
</p>

## Límites de uso de la traducción automática

Los usuarios del Community Plan (Plan Comunitario) pueden **traducir hasta 6000 caracteres** al mes de forma automática. La traducción automática cuenta para este límite, ya sea que las respuestas **se procesen de forma individual o masiva**.

Si necesitas más capacidad de traducción, puedes [subir de categoría de plan](https://www.kobotoolbox.org/pricing/) para obtener una cuota mayor o comprar el [complemento](https://support.kobotoolbox.org/es/account_settings.html#complementos) de procesamiento del lenguaje natural (Paquete NLP). También puedes seguir traduciendo respuestas manualmente sin límite de uso.

## Resolución de problemas

<details>
    <summary><strong>La traducción no se carga</strong></summary>
    A veces, una traducción adicional puede quedarse en la pantalla de carga después de que termine el procesamiento. Actualiza la página y debería aparecer la traducción completada.
</details>
