---
sidebar_position: 5
---

# Cifrado y seguridad {#encryption--security}

[Abrir los ajustes de Cifrado en Cadence](https://app.cadence.day/settings/encryption) ([cómo funcionan estos enlaces](../intro.md#open-cadence))

## ¿Mis datos están cifrados? {#is-my-data-encrypted}

En parte, y con precisión:

- Los **nombres de las actividades** y el **texto de las notas** están **cifrados de extremo a extremo**: se cifran en tu dispositivo y solo pueden leerse en tus dispositivos vinculados. Nosotros no podemos leerlos.
- **Todo lo demás no está cifrado de extremo a extremo**: los horarios de las horas que registras, a qué actividad pertenece cada hora, los colores y los iconos de las actividades, las entradas de módulos y momentos (como el ánimo, o el título y la valoración de una película) y los datos de tu cuenta.

Todo el tráfico hacia Cadence usa TLS, y nuestro proveedor de base de datos cifra los datos almacenados en reposo.

## ¿Qué cifrado usa Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM para el texto, con la clave de cada texto envuelta para cada uno de tus dispositivos mediante X25519. Los formatos antiguos de versiones anteriores se siguen leyendo y se actualizan. Más información en [Privacidad y seguridad](/es/docs/features/privacy-security#how-the-encryption-works).

## ¿Dónde están mis claves? {#where-are-my-keys}

En el llavero de tu iPhone. Cada dispositivo tiene las suyas. Tus dispositivos solo publican sus claves públicas en Cadence. Puedes verlas en **Ajustes → Privacidad → Cifrado**.

## ¿Cómo uso mis datos en un dispositivo nuevo? {#how-do-i-use-my-data-on-a-new-device}

Vincúlalo:

1. Inicia sesión en el dispositivo nuevo. Muestra **Vincular este dispositivo** y un código QR.
2. En un dispositivo que tenga tus datos: **Ajustes → Cifrado → Vincular nuevo dispositivo**, y escanea el código.
3. Comprueba que ambos dispositivos muestran el mismo código y toca **Confirmar y vincular**.

## ¿Por qué veo «No se puede descifrar»? {#why-do-i-see-unable-to-decrypt}

El dispositivo en el que estás no tiene la clave con la que se cifró ese texto, normalmente porque aún no se ha vinculado a tu otro dispositivo. Vincúlalo (más arriba). Cadence nunca sobrescribe el texto cifrado en ese estado, así que, al vincularlo, vuelve a poder leerse.

## ¿Qué pasa si pierdo todos mis dispositivos? {#what-happens-if-i-lose-all-my-devices}

Tus claves de cifrado viven solo en tus dispositivos. Si desaparecen todos los dispositivos que las tienen, no podemos recuperar los nombres de tus actividades ni el texto de tus notas. Todo lo que no está cifrado de extremo a extremo sigue en tu cuenta si la Sincronización en la nube estaba activada.

## ¿Pueden las personas que trabajan en Cadence ver mis datos? {#can-cadence-employees-see-my-data}

No los nombres de tus actividades ni el texto de tus notas. Los datos que no están cifrados de extremo a extremo y que sincronizaste con tu cuenta están protegidos por controles de acceso, pero técnicamente son legibles en nuestros servidores. (Lo que la asistencia puede ver en la app se describe más arriba.) Los datos que nunca sincronizaste no están en nuestros servidores en absoluto.

## ¿Los datos de Ubicación o Salud están cifrados? {#is-location-or-health-data-encrypted}

Nunca salen de tu iPhone, así que no se suben en ninguna forma. En el dispositivo los protege iOS. Consulta [Ubicación y Salud](/es/docs/faq/location-health).

## ¿Puede la asistencia mirar mi app? {#can-support-look-at-my-app}

Desde la versión 0.14.0, solo si lo permites, durante un tiempo limitado. La vista es de solo lectura y nunca muestra los nombres de las actividades, las notas ni lo que escribiste en los módulos. Consulta [Obtener ayuda en la app](./troubleshooting.md#getting-help-in-the-app).

## ¿Mis datos se comparten con terceros? {#is-my-data-shared-with-third-parties}

No vendemos ni compartimos tus datos con fines publicitarios. Usamos unos pocos proveedores de servicios para hacer funcionar Cadence (inicio de sesión, base de datos, analíticas, diagnósticos y, desde la versión 0.14.0, el estado de la suscripción), que se enumeran en la [Política de privacidad](/es/docs/legal/privacy#service-providers).

## ¿Cómo informo de un problema de seguridad? {#how-do-i-report-a-security-issue}

Escribe a [admin@cadence.day](mailto:admin@cadence.day) con una descripción y los pasos para reproducirlo. Por favor, no lo publiques abiertamente.
