# Privacidad y seguridad {#privacy--security}

[Abrir los ajustes de Cifrado en Cadence](https://app.cadence.day/settings/encryption) ([cómo funcionan estos enlaces](../intro.md#open-cadence))

Cómo guarda y protege Cadence tus datos, en palabras sencillas. La [Política de privacidad](/es/docs/legal/privacy) es la versión completa y vinculante.

## Tus datos viven en tu iPhone {#your-data-lives-on-your-iphone}

Cadence es local primero. Tus actividades, horas, notas y seguimientos se guardan en una base de datos de tu iPhone. Copiarlos a tu cuenta de Cadence es opcional: eso es la **Sincronización en la nube** (Ajustes → General), y está **desactivada de forma predeterminada**.

Incluso con la Sincronización en la nube desactivada, tu cuenta, tu inicio de sesión y tus claves de cifrado usan los servidores de Cadence. Consulta [Sincronización en la nube y dispositivos](/es/docs/faq/sync-and-devices).

## Qué está cifrado {#what-is-encrypted}

**Cifrado de extremo a extremo** (se cifra en tu dispositivo y solo se lee en tus dispositivos):

- los nombres de las actividades;
- el texto de las notas.

**Sin cifrado de extremo a extremo**:

- los horarios de las horas que registras y a qué actividad pertenece cada una;
- los colores y los iconos de las actividades;
- las entradas de módulos y momentos (por ejemplo, el ánimo, o el título y la valoración de una película);
- los datos de tu cuenta (nombre, correo electrónico, foto de perfil).

Cuando la Sincronización en la nube está activada, estos datos se envían por una conexión cifrada (TLS) y los almacena nuestro proveedor de base de datos, que los cifra en reposo. Solo los campos cifrados de extremo a extremo son ilegibles para nosotros.

### Cómo funciona el cifrado {#how-the-encryption-works}

- Cada dispositivo tiene sus propias claves, guardadas en el llavero del iPhone.
- El texto se cifra con **AES-256-GCM**. La clave de cada texto se envuelve para cada uno de tus dispositivos con el acuerdo de claves **X25519**, de modo que cada dispositivo vinculado pueda leerlo.
- Tus dispositivos publican en Cadence solo sus claves **públicas**. Las claves privadas nunca se nos envían de una forma que podamos leer.
- Los formatos antiguos de versiones anteriores de la app se siguen leyendo y se actualizan cuando es posible.

Puedes ver tus claves, la huella de este dispositivo y cómo funciona en **Ajustes → Privacidad → Cifrado**.

![Ajustes, Cifrado: la sección «Este dispositivo» con Vincular nuevo dispositivo](/img/app/settings-encryption.webp)

### Vincular un dispositivo nuevo {#linking-a-new-device}

Un dispositivo nuevo no puede leer tus nombres y notas cifrados hasta que lo vinculas:

1. En el dispositivo nuevo, inicia sesión. Cadence muestra **Vincular este dispositivo** con un código QR.
2. En un dispositivo que ya tenga tus datos, ve a **Ajustes → Cifrado → Vincular nuevo dispositivo** y escanea el código.
3. Comprueba que el código que se muestra en ambos dispositivos coincide y toca **Confirmar y vincular**.

![Vincular nuevo dispositivo: pega el código o escanea el código QR que se muestra en el dispositivo nuevo](/img/app/encryption-link-new-device.webp)

Si omites la vinculación (**Continuar sin vincular**), los nombres y las notas cifrados de tus otros dispositivos pueden aparecer como «No se puede descifrar» en el dispositivo nuevo hasta que lo vincules.

## Extensiones {#extensions}

Las extensiones son opcionales y necesitan una cuenta.

**Calendario, Ubicación y Apple Salud** leen datos en tu iPhone. Lo que leen **se queda en tu iPhone y nunca se sube**.

- **Calendario** muestra los eventos del calendario de tu iPhone junto a tus horas. Cadence no los guarda ni los modifica.
- **Ubicación** guarda dónde estabas cuando registras una hora.
- **Apple Salud**: Cadence puede leer la frecuencia cardiaca, la frecuencia cardiaca en reposo, la variabilidad de la frecuencia cardiaca, los pasos, la distancia caminada y corrida, la distancia en bicicleta, los pisos subidos, los minutos de ejercicio, las horas de pie, la energía activa, el sueño, los entrenamientos y los minutos de atención plena. Tú eliges cuáles en la hoja de permisos de iOS. Nunca escribe en Apple Salud.

**Linear** conecta tu cuenta de Linear, solo lectura, y muestra las incidencias asignadas a ti que empezaste o completaste en una hora. Tu iPhone consulta directamente a Linear; el inicio de sesión pasa por un servidor de Cadence, que no guarda el inicio de sesión.

**Strava, GitHub y Spotify** se conectan del mismo modo, solo lectura; lo que tu iPhone recibe de ellos se te muestra y no se guarda. Consulta [Extensiones](/es/docs/features/extensions) y la [Política de privacidad](/es/docs/legal/privacy).

## Acceso de asistencia {#support-access}

Desde la versión 0.14.0, nuestra asistencia puede ver tu app solo después de que lo permitas, durante un tiempo limitado. La vista es de solo lectura y está depurada: sin nombres de actividades, notas ni entradas de módulos. También puedes enviar un informe que ves completo antes. Consulta [Obtener ayuda en la app](../faq/troubleshooting.md#getting-help-in-the-app).

La [Política de privacidad](/es/docs/legal/privacy) tiene los detalles. Consulta también [Ubicación y Apple Salud](/es/docs/features/extensions).

## Analíticas y diagnósticos {#analytics-and-diagnostics}

- **PostHog** recibe eventos de uso anónimos de la app para iPhone (por ejemplo, app abierta, pantalla vista) con información del dispositivo y de la versión de la app. Nunca recibe tu contenido, tu nombre ni tu correo electrónico.
- **Sentry** recibe un informe cuando la app se cierra de forma inesperada o encuentra un error, incluido un fallo al cifrar o descifrar, sin claves, datos cifrados ni tu contenido.
- **RevenueCat** (desde la versión 0.14.0) recibe el identificador de tu cuenta y la información de tu compra para saber si Cadence Pro está activo.
- **Expo** recibe mediciones del rendimiento de la app, como el tiempo de arranque.

No vendemos tus datos, no mostramos anuncios y no te rastreamos en otras apps.

## Tus controles {#your-controls}

- **Sincronización en la nube**: activada o desactivada, en cualquier momento (Ajustes → General).
- **Calendario, Ubicación y Apple Salud**: desactívalas (Ajustes → Extensiones). Ahí también puedes eliminar el historial de ubicación y de Salud.
- **Linear**: desconéctalo (Ajustes → Extensiones → Linear). Hazlo antes de eliminar la app, porque eliminarla por sí sola puede no quitar el inicio de sesión de Linear.
- **Exportar**: **Exportar todos los datos** (Ajustes → General) guarda tus actividades, horas, notas y seguimientos de tu iPhone como un archivo (un ZIP si tus notas tienen imágenes). **Exportar todos los datos de extensiones** (Ajustes → Extensiones) guarda tu historial de ubicación y de Salud en un archivo protegido con frase de contraseña.
- **Eliminar tu cuenta**: Ajustes → Cuenta → **Eliminar cuenta**. Tu inicio de sesión se elimina de inmediato y los datos de tu cuenta de Cadence se eliminan de forma permanente 7 días después. Esto no se puede deshacer. Los datos de tu iPhone se eliminan cuando eliminas la app.

## Informar de un problema de seguridad {#reporting-a-security-issue}

¿Has encontrado una vulnerabilidad? Escribe a [admin@cadence.day](mailto:admin@cadence.day) en lugar de publicarla abiertamente, con una descripción y los pasos para reproducirla.
