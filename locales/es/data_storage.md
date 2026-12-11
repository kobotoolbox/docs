# Almacenamiento de datos
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/aacde96a15dff70f00803595f47423d05c8a5e32/source/data_storage.md" class="reference">6 de noviembre de 2026</a>

KoboToolbox almacena de forma segura los datos de los proyectos mediante Amazon Web Services (AWS). El lugar donde se almacenan tus datos depende del servidor que elegiste al [crear tu cuenta](https://support.kobotoolbox.org/es/creating_account.html#elegir-el-servidor-adecuado):

| Servidor de KoboToolbox               | Ubicación de almacenamiento de los datos |
| ------------------------------------- | ----------------------------------------- |
| Servidor Global                       | Estados Unidos                            |
| Servidor con sede en la Unión Europea | Irlanda y Alemania                        |

Ambos servidores ofrecen las mismas funcionalidades de KoboToolbox. Sin embargo, los proyectos y los datos no se pueden transferir ni compartir entre el Servidor Global y el Servidor con sede en la Unión Europea. Para colaborar en un proyecto, los usuarios deben tener cuentas en el mismo servidor.

<p class="note">
Para obtener más información sobre las prácticas de seguridad y protección de datos de KoboToolbox, visita el <a href="https://trust.kobotoolbox.org">Centro de confianza de KoboToolbox</a>.
</p>

## Qué datos se almacenan

KoboToolbox almacena dos tipos principales de datos de los proyectos:
* **Los datos de los formularios y de los envíos,** como las preguntas y las respuestas, se almacenan en una base de datos de AWS.
* **Los archivos y el contenido multimedia enviados por las personas encuestadas,** como imágenes, grabaciones de audio, videos y documentos, se almacenan en Amazon Simple Storage Service (Amazon S3).

Los datos de tus proyectos se conservan en KoboToolbox hasta que los elimines. Cuando eliminas un envío, se **borra de forma permanente** en ese mismo momento. En cambio, los proyectos, las cuentas y los archivos adjuntos eliminados se conservan durante un máximo de 30 días antes de borrarse de forma permanente.

<p class="note">
  <strong>Nota:</strong> Según los Términos de servicio de KoboToolbox, una cuenta se considera inactiva si no se ha registrado ninguna actividad durante dos años consecutivos. De acuerdo con la <a href="https://www.kobotoolbox.org/legal/inactive-accounts/">Política de cuentas inactivas</a>, Kobo se reserva el derecho de eliminar las cuentas inactivas y todos los proyectos y datos asociados.
</p>

## Límites de almacenamiento de archivos

Tu límite de almacenamiento de archivos depende de tu [plan de KoboToolbox](https://www.kobotoolbox.org/pricing/):

| Plan                                  | Almacenamiento de archivos |
| ------------------------------------- | --------------------------- |
| Community Plan (Plan Comunitario)     | 1 GB                        |
| Professional Plan (Plan Profesional)  | Ilimitado                   |
| Teams Plan (Plan Equipos)              | Ilimitado                   |
| Enterprise Plan (Plan Empresarial)    | Ilimitado                   |

Solo **los archivos y el contenido multimedia enviados por las personas encuestadas** cuentan para el límite de almacenamiento de archivos de tu plan. Los archivos y el contenido multimedia que se adjuntan a un formulario durante su elaboración no cuentan para este límite.

Puedes consultar tu uso actual del almacenamiento de archivos y los límites de tu plan en la página **Uso** de la [configuración de tu cuenta](https://support.kobotoolbox.org/es/account_settings.html#uso).

<p class="note">
  <strong>Nota:</strong> Si tu cuenta se mantiene por encima de su <a href="https://support.kobotoolbox.org/es/account_usage_limits.html">límite de almacenamiento de archivos</a> durante más de 90 días, KoboToolbox comenzará a eliminar los archivos multimedia adjuntos, empezando por los más antiguos. Los datos de los envíos nunca se eliminarán.
</p>

Para gestionar el uso del almacenamiento, puedes:
* [Analizar](https://support.kobotoolbox.org/es/qualitative_analysis.html), [descargar](https://support.kobotoolbox.org/es/managing_media_responses.html#descargar-archivos-multimedia) y [eliminar](https://support.kobotoolbox.org/es/managing_media_responses.html#eliminar-archivos-multimedia) los archivos multimedia que ya no necesitas.
* Comprar [almacenamiento de archivos adicional](https://support.kobotoolbox.org/es/account_settings.html#complementos) en la página **Complementos** de la configuración de tu cuenta.
* Subir de categoría a un [plan de pago de KoboToolbox](https://www.kobotoolbox.org/pricing/).

<p class="note">
  Para obtener más información sobre cómo supervisar y gestionar el almacenamiento de archivos en tu cuenta de KoboToolbox, consulta <a href="https://support.kobotoolbox.org/es/account_usage_limits.html">Administrar los límites de uso de la cuenta</a>.
</p>

## Servidores privados

Para las organizaciones con requisitos avanzados de residencia de datos o de infraestructura, KoboToolbox también ofrece [implementaciones de servidores privados](https://www.kobotoolbox.org/enterprise/). Con estas implementaciones, puedes elegir dónde se almacenan y gestionan tus datos.

Los servidores privados ofrecen las mismas funcionalidades esenciales de KoboToolbox y dan a las organizaciones control total sobre la ubicación del alojamiento, los requisitos de cumplimiento y la gestión de la infraestructura. Los datos pueden alojarse en cualquiera de los **28 países donde se ofrece el servicio** o en tu propia infraestructura **en cualquier parte del mundo.**
