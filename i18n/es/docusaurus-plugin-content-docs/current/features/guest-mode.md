# Usar Cadence sin una cuenta {#using-cadence-without-an-account}

En iPhone puedes empezar a usar Cadence sin registrarte. En la primera pantalla, toca **Empezar a usar Cadence**. Todo lo que registres se queda en tu iPhone. Puedes crear una cuenta más adelante, desde Ajustes, si quieres tus datos en otros dispositivos.

El modo invitado es solo para iPhone. La app web sigue necesitando una cuenta.

## Qué puede hacer una persona invitada {#what-a-guest-can-do}

- Registrar horas, añadir notas y verlas en el **Calendario**.
- Elegir un conjunto inicial de actividades durante la configuración, y luego añadir, renombrar y quitar las suyas.

Una persona invitada tiene las pestañas **Registro**, **Calendario** y **Ajustes**, además de una pestaña **Análisis** que solo muestra una vista previa bloqueada.

## Límites gratuitos {#free-limits}

Desde la versión 0.14.0, los [límites del plan gratuito](../faq/cadence-pro.md) se aplican a las personas invitadas: hasta 9 actividades activas, el mes actual y los 6 meses anteriores de historial, y ninguna extensión. Para suscribirte a Cadence Pro, crea primero una cuenta.

## Lo que una persona invitada no tiene {#what-a-guest-doesnt-have}

- **Sin sincronización.** No se copia nada a un servidor y nada llega a la app web ni a otros dispositivos.
- **Sin exportación.** La exportación de Ajustes es para cuentas.
- **Sin extensiones.** Ubicación y Apple Salud están desactivadas para las personas invitadas.
- **Sin módulos ni momentos.**
- **Sin gráficos de Análisis ni pestaña Perfil.**
- **Sin recuperación.** Tus datos existen solo en este iPhone. Si pierdes o cambias el teléfono, o eliminas la app, no se pueden recuperar. Cadence no puede recuperarlos por ti, porque nunca tuvo una copia.

## Dónde están tus datos {#where-your-data-is}

Tus actividades, horas, notas, módulos y momentos están en una base de datos de tu iPhone. Los nombres de las actividades y el texto de las notas se cifran antes de guardarse, con una clave que se queda en tu iPhone. Como otros datos de apps, la base de datos puede formar parte de las copias de seguridad del propio iPhone (por ejemplo, la copia de iCloud, si la usas). No hemos confirmado si la clave se recupera al restaurar una copia en un iPhone nuevo, así que no cuentes con ello.

Una persona invitada no inicia sesión, así que Cadence no hace ninguna solicitud de inicio de sesión ni de cuenta. La app sí hace un tipo de solicitud: descarga la lista pública de tipos de módulos y momentos, y los ajustes preestablecidos de actividades. Esa solicitud no lleva ninguna cuenta ni ninguno de tus datos. Sí llega a nuestros servidores, así que, como cualquier solicitud, les expone tu dirección IP.

## Elimina tus datos {#delete-your-data}

**Ajustes → Eliminar los datos de este iPhone** quita de este iPhone tus actividades, horas, notas, módulos y momentos. Se te pide que lo confirmes, y no se puede deshacer. Tu clave de cifrado se queda en el iPhone.

## Crea una cuenta más adelante {#create-an-account-later}

**Ajustes → Crear una cuenta** abre primero una breve explicación. Si continúas, te registras, y luego Cadence vuelve a cifrar tus datos para tu cuenta nueva y los copia en ella, para que puedas abrirlos en la web y en otros dispositivos. No se elimina nada del iPhone. Si la subida se interrumpe, tus datos se quedan en el iPhone, y Ajustes ofrece **Termina de configurar la sincronización** para que puedas intentarlo de nuevo.

Si inicias sesión en una cuenta que ya tiene datos:

- Cadence te pide primero que **vincules este iPhone** al cifrado de la cuenta. No se mueve nada hasta que lo hagas.
- Cadence nunca sobrescribe lo que la cuenta ya tiene. Cuando una hora de tu iPhone coincide con una hora de la cuenta, se conservan ambas versiones como un conflicto de sincronización y eliges tú. Si las entradas se solapan de un modo que no puede resolver, no se mueve nada y Cadence te lo dice.

Para ver los detalles de lo que Cadence recoge y comparte, consulta [Privacidad y seguridad](./privacy-security.md) y la [Política de privacidad](../legal/privacy.md).
