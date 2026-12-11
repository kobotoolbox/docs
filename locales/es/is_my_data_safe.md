# Seguridad y protección de los datos en KoboToolbox
**Última actualización:** <a href="https://github.com/kobotoolbox/docs/blob/bd5c59e14b8b74149248e9f1f910e237aefe8947/source/is_my_data_safe.md" class="reference">6 de noviembre de 2026</a>

KoboToolbox aplica medidas de seguridad administrativas, físicas, organizativas y técnicas para proteger los datos de los usuarios. Este artículo resume las medidas de seguridad que se aplican en los servidores de KoboToolbox administrados por [Kobo, Inc.](https://www.kobo.ngo/about), la organización sin fines de lucro responsable de la plataforma.

KoboToolbox [cumple](https://support.kobotoolbox.org/es/gdpr.html) con el Reglamento General de Protección de Datos (RGPD) de la Unión Europea. Los usuarios que se encuentran en la Unión Europea también pueden firmar un [acuerdo de tratamiento de datos (DPA)](https://www.digisigner.com/online/showTemplate?linkId=495db186-9c9e-4627-99f7-a943282eeab5).

## Confidencialidad de los datos

KoboToolbox utiliza varias medidas de seguridad para evitar el acceso no autorizado a los datos de los usuarios.

### Controles de acceso físico

Amazon Web Services (AWS) aloja los servidores de KoboToolbox y aplica medidas de seguridad física para proteger sus centros de datos. Estas medidas incluyen la videovigilancia y el control de acceso a las instalaciones que albergan los servidores. Solo el personal autorizado puede acceder a esas instalaciones.

<p class="note">
Para obtener más información, consulta <a href="https://aws.amazon.com/compliance/data-center/controls/">Controles de los centros de datos de AWS</a>.
</p>


### Seguridad de las cuentas y cifrado de datos

KoboToolbox utiliza las siguientes medidas para proteger las cuentas y los datos de los usuarios:

* **Protección con contraseña:** Todas las cuentas de KoboToolbox están protegidas con contraseña. Los usuarios reciben información sobre la solidez de sus contraseñas para ayudarles a crear contraseñas seguras.
* **Autenticación de dos factores (2FA):** Todos los usuarios de KoboToolbox pueden [activar la autenticación de dos factores](https://support.kobotoolbox.org/es/two_factor_authentication.html) para añadir una capa adicional de seguridad a sus cuentas.
* **Almacenamiento seguro de contraseñas:** Las contraseñas se almacenan como valores hash cifrados mediante el sistema de hash de contraseñas de Django. Este sistema usa la función de derivación de claves basada en contraseñas, versión 2 (PBKDF2), con el algoritmo de hash seguro de 256 bits (SHA-256). Las contraseñas nunca se almacenan en texto plano en el servidor.
* **Cifrado en reposo:** Todo el contenido almacenado en las bases de datos se cifra a nivel de disco.
* **Cifrado en tránsito:** Los datos que se transmiten a los servidores de KoboToolbox se cifran para protegerlos durante la transferencia.
* **Cifrado avanzado de datos:** Los usuarios pueden [activar el cifrado a nivel de proyecto](https://support.kobotoolbox.org/es/encrypting_forms.html) para cifrar los envíos de formularios antes de que lleguen al servidor. Los datos cifrados solo se pueden descifrar localmente con la clave privada correspondiente.

### Controles de acceso interno

El acceso a los servidores de KoboToolbox está reservado a los administradores de sistemas autorizados, que acceden a ellos para actualizar el software y realizar tareas de mantenimiento.

Las medidas de seguridad adicionales incluyen:
* **Autenticación:** Para acceder a los servidores, los administradores de sistemas deben usar la autenticación por clave pública mediante el protocolo de shell seguro (SSH). Para acceder a las consolas de administración de AWS, deben usar la autenticación de dos factores.
* **Registro de accesos:** AWS registra las acciones que se realizan en su consola de administración. Kobo también registra los eventos de acceso por SSH, que se pueden vincular a los usuarios autorizados mediante sus claves SSH.
* **Restricciones de red:** Los cortafuegos limitan las conexiones SSH a una lista reducida de direcciones autorizadas del protocolo de Internet (IP). Esto ayuda a prevenir el acceso no autorizado y los ataques de fuerza bruta.


### Protección de datos desde el diseño y por defecto

KoboToolbox incorpora medidas de protección de datos en el diseño y la configuración predeterminada de su plataforma:

* Para crear una cuenta de KoboToolbox, solo se requiere una cantidad limitada de datos personales.
* El personal de Kobo debe cumplir las políticas de privacidad de la organización.
* Kobo no accede a los datos que se tratan en nombre de los usuarios.
* Los usuarios pueden activar el cifrado avanzado para proteger los envíos antes de que lleguen a los servidores de KoboToolbox.
* Para facilitar la seudonimización, los usuarios pueden eliminar en bloque la información identificativa de los datos recolectados.

## Integridad de los datos

KoboToolbox aplica medidas para proteger los datos durante su transmisión y controlar quién puede enviarlos.

### Controles de transferencia de datos

Los datos que se transmiten entre los usuarios y los servidores de KoboToolbox se cifran para protegerlos durante la transferencia.

### Controles de entrada de datos

Los propietarios de proyectos pueden usar la configuración de permisos de KoboToolbox para gestionar quién está autorizado a enviar datos.

Para la mayoría de las solicitudes realizadas mediante el protocolo de transferencia de hipertexto (HTTP), los registros de acceso al servidor también incluyen los nombres de usuario de quienes se han autenticado. Esto facilita el seguimiento de la actividad de los usuarios.

## Disponibilidad y resiliencia de los datos

KoboToolbox utiliza copias de seguridad y medidas de supervisión e infraestructura para mantener la disponibilidad del servicio y facilitar la recuperación en caso de fallos del sistema.

### Copias de seguridad y recuperación de datos

* Kobo realiza copias de seguridad diarias de todas las bases de datos y las guarda en una ubicación remota y separada.
* En caso de una interrupción crítica del servicio, Kobo trabaja para restaurar lo antes posible los datos de los usuarios a partir de la copia de seguridad más reciente.
* KoboToolbox admite la recuperación a un momento dado (PITR), que permite restaurar los datos al estado que tenían en un momento específico. La plataforma puede seguir recibiendo envíos con capacidad reducida durante la recuperación.

### Infraestructura y disponibilidad de los servidores

* **Protección de la red:** Los cortafuegos restringen las conexiones externas. El tráfico público que utiliza HTTP o el protocolo seguro de transferencia de hipertexto (HTTPS) pasa por los balanceadores de carga de AWS en lugar de ir directamente a los servidores de KoboToolbox.
* **Infraestructura redundante:** KoboToolbox utiliza varias instancias de servidor que funcionan al mismo tiempo. Se pueden añadir más instancias para reducir el impacto de los fallos localizados.
* **Supervisión de los sistemas:** Las alertas automáticas, los avisos de los usuarios y la supervisión que realiza el personal ayudan a detectar y atender los problemas técnicos.
* **Respuesta a incidentes:** Los administradores de sistemas están disponibles para responder a fallos críticos. Kobo también mantiene planes de contingencia que prevén la participación de personal en distintas ubicaciones geográficas para facilitar la recuperación del servicio.

### Prevención de interrupciones del servicio
Para mantener la disponibilidad de la plataforma, Kobo puede restringir o suspender las cuentas que generen una carga excesiva en los servidores de KoboToolbox o que hagan cualquier otro uso indebido del servicio.

<p class="note">
Para obtener más información sobre las prácticas de seguridad y protección de datos de KoboToolbox, visita el <a href="https://trust.kobotoolbox.org">Centro de confianza de KoboToolbox</a>.
</p>
