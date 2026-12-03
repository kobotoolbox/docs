# Cumplimiento de HIPAA
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/6037a628c7cecdba2521720c9204756d872641e5/source/hipaa_compliance.md" class="reference">28 de julio de 2026</a>

La Ley de Portabilidad y Responsabilidad del Seguro Médico (HIPAA, por sus siglas en inglés) es una ley de Estados Unidos que establece requisitos para proteger cierta información de salud. La HIPAA puede aplicarse a las entidades cubiertas, a los asociados comerciales y a otras organizaciones que manejan información de salud protegida (PHI, por sus siglas en inglés). La PHI puede incluir información sobre la salud de una persona, su atención médica o el pago de esa atención.

Este artículo explica las limitaciones del uso de KoboToolbox en proyectos sujetos a la HIPAA.

## Servidores públicos de KoboToolbox

Los servidores públicos de KoboToolbox no están diseñados para cumplir los requisitos específicos de la HIPAA. Aunque KoboToolbox incluye funcionalidades de seguridad como los [permisos de la cuenta](https://support.kobotoolbox.org/es/managing_permissions.html), la [autenticación de dos factores](https://support.kobotoolbox.org/es/two_factor_authentication.html), los [registros de actividad](https://support.kobotoolbox.org/es/activity_logs.html) y el [cifrado de formularios](https://support.kobotoolbox.org/es/encrypting_forms.html), estas medidas no bastan por sí solas para que los servidores públicos cumplan con la HIPAA.

Las organizaciones no deberían recolectar, almacenar ni procesar PHI en los servidores públicos de KoboToolbox cuando se requiera cumplir con la HIPAA.

## Implementaciones privadas de KoboToolbox

Las organizaciones que necesiten usar KoboToolbox en un proyecto regulado por la HIPAA pueden considerar la opción de operar una [implementación privada de KoboToolbox](https://github.com/kobotoolbox/kobo-install) con un proveedor de alojamiento que facilite el cumplimiento de la HIPAA.

Una implementación privada no cumple automáticamente con la HIPAA. La organización es responsable de asegurarse de que el entorno de alojamiento, la configuración de KoboToolbox, las políticas, los procedimientos, los acuerdos y las operaciones diarias cumplan todos los requisitos aplicables.

Es posible que las organizaciones también tengan que celebrar acuerdos de asociado comercial con proveedores de alojamiento y otros proveedores de servicios que generen, reciban, conserven o transmitan PHI en formato electrónico.

Antes de usar KoboToolbox para recolectar información de salud, consulta al equipo de privacidad, de seguridad o de asuntos legales de tu organización para determinar si se aplica la HIPAA y qué medidas de protección se requieren.
