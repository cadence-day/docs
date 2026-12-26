# Sincronización en la nube y dispositivos {#cloud-sync--devices}

[Abrir los ajustes de General en Cadence](https://app.cadence.day/settings/general) ([cómo funcionan estos enlaces](../intro.md#open-cadence))

Dónde viven tus datos, qué hace la Sincronización en la nube y cómo usar Cadence en más de un dispositivo.

## ¿Dónde se guardan mis datos? {#where-is-my-data-stored}

En tu iPhone. Cadence guarda tus actividades, franjas horarias, notas y seguimientos en una base de datos del dispositivo, de modo que la app funciona sin conexión y no hace falta subir nada.

Copiar esos datos a tu cuenta de Cadence es opcional. Eso es lo que hace la **Sincronización en la nube**.

## ¿Qué es la Sincronización en la nube? {#what-is-cloud-sync}

La **Sincronización en la nube** copia tus actividades, notas, seguimientos y franjas horarias a tu cuenta de Cadence y los mantiene actualizados. La encuentras en **Ajustes → General → Sincronización en la nube**.

![Ajustes, General: la sección Sincronización en la nube con el interruptor «Sincronizar con la nube»](/img/app/settings-general-cloud-sync.webp)

Está **desactivada de forma predeterminada**.

## ¿Qué ocurre cuando la Sincronización en la nube está desactivada? {#what-happens-when-cloud-sync-is-off}

Es el «modo local»:

- Tus actividades, notas, seguimientos y franjas horarias **se quedan en tu iPhone**. No se suben.
- Tu **cuenta, tu inicio de sesión y tus claves de cifrado siguen usando los servidores de Cadence**. Sigues necesitando una cuenta y una conexión para iniciar sesión.
- Algunos análisis que se calculan en el servidor necesitan que la Sincronización en la nube esté activada.
- Si pierdes tu iPhone, no podemos restaurar los datos que existen solo en él. La copia de seguridad del propio iPhone (por ejemplo, la copia de iCloud) sí los incluye.

## ¿Qué ocurre cuando activo la Sincronización en la nube? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence te pide que lo confirmes.
2. Todo lo que registraste mientras la sincronización estaba desactivada se **sube** a tu cuenta.
3. El historial existente de tu cuenta se **copia en tu iPhone**.
4. Una pantalla **Sincronizando tus datos** muestra el progreso, paso a paso. Puedes tocar **Seguir en segundo plano** y seguir usando la app.

Después, los nuevos cambios se suben en segundo plano. No se elimina nada, y el texto cifrado (los nombres de las actividades y las notas) sigue cifrado exactamente igual que antes.

Si no tienes conexión, la sincronización espera y continúa sola cuando vuelves a estar en línea. Si algo falla, tus datos siguen seguros en tu iPhone y Ajustes muestra cuántos elementos siguen pendientes, con un botón **Sincronizar otra vez**.

## ¿Qué ocurre cuando vuelvo a desactivar la Sincronización en la nube? {#what-happens-when-i-turn-cloud-sync-off-again}

La sincronización se detiene. **No se elimina nada**: tu iPhone conserva todo, y lo que ya se había subido permanece en tu cuenta. Los nuevos cambios se quedan en tu iPhone hasta que vuelvas a activar la sincronización.

## ¿Por qué la Sincronización en la nube se activó sola? {#why-did-cloud-sync-turn-itself-on}

Porque iniciaste sesión en la **app web de Cadence** con la misma cuenta. La app web solo muestra lo que hay en tu cuenta de Cadence, así que Cadence activa la Sincronización en la nube y te lo comunica con el mensaje «La sincronización en la nube está activada».

Puedes volver a desactivarla en **Ajustes → General**. La app web dejará entonces de mostrar datos nuevos de tu iPhone.

## ¿Puedo usar Cadence en varios dispositivos? {#can-i-use-cadence-on-several-devices}

Sí, con la Sincronización en la nube activada y la misma cuenta en cada dispositivo. Dos cosas que conviene saber:

- **Vincula primero cada dispositivo nuevo.** Los nombres de las actividades y las notas se cifran con claves que viven en tus dispositivos. Un dispositivo nuevo solo puede leerlos después de que lo vincules a un dispositivo que ya tenga las claves, escaneando un código QR. Consulta [Cifrado y seguridad](/es/docs/faq/encryption).
- **La sincronización entre varios dispositivos aún se está terminando.** No cuentes todavía con que mantenga varios dispositivos perfectamente a la par. Si editas la misma hora o nota en dos dispositivos, es posible que uno de los cambios no aparezca en el otro.

El historial de ubicación y de Salud nunca se sincroniza. Se queda en el iPhone que lo registró. Para trasladarlo a un iPhone nuevo, usa **Ajustes → Extensiones → Exportar datos** e **Importar datos**.

## ¿Cadence funciona sin conexión? {#does-cadence-work-offline}

Sí. Todo lo que registras se guarda primero en tu iPhone. Con la Sincronización en la nube activada, los cambios se suben cuando vuelves a tener conexión.

## ¿Cómo elimino mis datos? {#how-do-i-delete-my-data}

- **Una entrada**: elimínala en la app.
- **Historial de ubicación o de Salud**: **Ajustes → Extensiones → Eliminar historial de ubicación** o **Eliminar historial de Salud**.
- **Tu cuenta**: **Ajustes → Cuenta → Eliminar cuenta**. Esto no cancela una suscripción a [Cadence Pro](./cadence-pro.md). Tu inicio de sesión se elimina de inmediato, y los datos de tu cuenta de Cadence se eliminan de forma permanente 7 días después. Esto no se puede deshacer.
- **Datos en tu iPhone**: elimina la app. Eliminar la cuenta no borra la copia que hay en el dispositivo.

Los detalles están en la [Política de privacidad](/es/docs/legal/privacy).
