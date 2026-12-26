# Solución de problemas {#troubleshooting}

## Mis datos no están en mi otro dispositivo {#my-data-isnt-on-my-other-device}

Comprueba tres cosas:

1. La **Sincronización en la nube** está activada en ambos dispositivos (Ajustes → General). Si está desactivada, los datos se quedan en el iPhone donde se registraron.
2. Ambos dispositivos han iniciado sesión en la **misma cuenta**.
3. El dispositivo nuevo está **vinculado**, para que pueda leer los nombres de las actividades y las notas (Ajustes → Cifrado → Vincular nuevo dispositivo).

La sincronización entre varios dispositivos aún se está terminando, así que un cambio hecho en dos dispositivos a la vez puede no aparecer en ambos. Consulta [Sincronización en la nube y dispositivos](/es/docs/faq/sync-and-devices).

## La sincronización no pudo terminar {#sync-could-not-finish}

Ajustes → General muestra cuántos elementos siguen pendientes. Comprueba tu conexión y toca **Sincronizar otra vez**. Mientras tanto, tus datos están seguros en tu iPhone.

## Veo «No se puede descifrar» {#i-see-unable-to-decrypt}

Este dispositivo no tiene la clave con la que se cifró el texto. Vincúlalo a un dispositivo que tenga tus datos. Consulta [Cifrado y seguridad](/es/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## No puedo iniciar sesión {#i-cant-sign-in}

- Usa el mismo método con el que te registraste (Apple, Google o correo electrónico).
- Con el correo electrónico, pide un código e introduce el código que te enviamos.
- Comprueba tu conexión: iniciar sesión siempre la necesita.

## El mapa o las lecturas de Salud están vacíos {#the-map-or-health-readings-are-empty}

- Comprueba que **Ubicación** o **Salud** está activada en Ajustes → Extensiones.
- La ubicación se guarda solo para las horas que registras mientras está activada y permitida.
- Para Salud, comprueba **Salud → Compartir → Apps → Cadence**.

Consulta [Ubicación y Salud](/es/docs/faq/location-health).

## Las horas se ven mal {#times-look-wrong}

Comprueba **Ajustes → General → Estilo de la hora** y **La semana empieza el**.

## No puedo eliminar mi cuenta {#i-cant-delete-my-account}

Elimínala en **Ajustes → Cuenta → Eliminar cuenta**, con conexión. Si falla, escríbenos a [admin@cadence.day](mailto:admin@cadence.day).

## La exportación no contiene todo {#export-doesnt-contain-everything}

**Exportar todos los datos** (Ajustes → General) exporta lo que hay en este iPhone. Con la Sincronización en la nube activada, puede que falte el historial que aún se está descargando; el archivo indica qué tablas están incompletas. El historial de ubicación y de Salud se exporta por separado desde **Ajustes → Extensiones → Exportar todos los datos de extensiones**.

## Obtener ayuda en la app {#getting-help-in-the-app}

Desde la versión 0.14.0, quienes han iniciado sesión tienen **Ajustes → Ayuda** con dos opciones. Ambas dependen de ti.

**Enviar un informe.** Toca **Preparar un informe**. Ves el informe completo antes de tocar **Enviar a asistencia**: datos de la app y del sistema, el estado de la Sincronización en la nube, si el nombre de cada actividad era visible (nunca el nombre) y los mensajes de error recientes. Lee los mensajes de error antes de enviar. Recibes un código de informe para dárselo a la asistencia. El informe se elimina a los 30 días.

**Acceso de asistencia.** Si pides ayuda, la asistencia puede pedir ver tu app. La solicitud aparece en la app, y no se muestra nada a menos que toques **Permitir durante 1 hora**. Puedes ampliarlo a 4 o 24 horas, o tocar **Detener ahora**, en **Ajustes → Ayuda → Acceso de asistencia**. La vista es de solo lectura y está depurada: la asistencia ve los colores y los iconos de tus actividades, las horas que registraste en los últimos 14 días y detalles técnicos como el estado de la sincronización. No puede ver los nombres de las actividades, las notas ni lo que escribiste en los módulos, y no puede cambiar nada. La [Política de privacidad](/es/docs/legal/privacy) tiene la lista completa.

## Algunos días o funciones anteriores están bloqueados {#some-older-days-or-features-are-locked}

Consulta [Cadence Pro](./cadence-pro.md) para ver los límites del plan gratuito (desde la versión 0.14.0). Si te suscribiste y sigues viéndolos, toca **Ajustes → Suscripción → Restaurar compras**.

## ¿Cómo informo de un error? {#how-do-i-report-a-bug}

Escribe a [admin@cadence.day](mailto:admin@cadence.day) con lo que ocurrió, lo que esperabas, el modelo de tu iPhone y la versión de la app (Ajustes → Información y legal), o publícalo en el [Discord de Cadence](https://discord.gg/cW9gCRA6Kn).
