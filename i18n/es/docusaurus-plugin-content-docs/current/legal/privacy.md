<div class="legal-bg">

# Política de privacidad de la app Cadence Visual Time Tracking {#privacy-policy-for-cadence-visual-time-tracking-app}

_Fecha de entrada en vigor: 24.12.2026_

_Última actualización: 26.12.2026_

Cadence («nosotros», «nuestro» o «nuestra») se compromete a proteger su privacidad. Esta Política de privacidad describe qué información recopilan la app Cadence (la «App», distribuida a través de la App Store de Apple) y la app web de Cadence, dónde se almacena, quién la procesa y las opciones de que usted dispone. Adoptamos un enfoque conservador: recopilamos únicamente lo que la App necesita para funcionar y para mejorar.

## Resumen {#summary}

- Sus franjas horarias, actividades, notas y seguimientos se almacenan **en su iPhone**. Copiarlos a su cuenta de Cadence («Sincronización en la nube») está **desactivado de forma predeterminada** y usted puede activarlo o desactivarlo en cualquier momento.
- Puede utilizar la App **sin una cuenta**. Con una cuenta, su inicio de sesión, su cuenta y sus claves de cifrado utilizan nuestros servidores, incluso cuando la sincronización en la nube está desactivada.
- **Los nombres de las actividades, el texto de las notas y las imágenes de las notas se cifran en su dispositivo** antes de guardarse o subirse. Los demás datos, como las horas que registra, no están cifrados de extremo a extremo.
- **Calendario, Ubicación y Apple Salud son extensiones opcionales.** Lo que leen permanece en su iPhone y **nunca se nos sube**.
- **Puede conectar GitHub, Linear, Spotify o Strava, si lo desea.** Su iPhone lee entonces directamente de su cuenta en esos servicios. Cadence no puede cambiar nada en ella, y lo que lee **se le muestra a usted, nunca se almacena y nunca se nos envía**.
- **Si se suscribe a Cadence Pro**, Apple se encarga del pago en la App del iPhone. En la app web, Stripe se encarga a través del pago de RevenueCat. Nunca recibimos los datos de su tarjeta. RevenueCat informa a la App de si su suscripción está activa.
- **Puede conectar una app de IA**, como Claude, ChatGPT o Cursor, y preguntarle por el tiempo que registra. Solo puede leer, solo lo que usted le permita ver, y **nunca sus notas ni los nombres cifrados de sus actividades**. Puede pausarla o desconectarla en cualquier momento.
- **Nuestro servicio de asistencia solo puede ver una vista limitada de su cuenta si usted lo permite**, durante un tiempo limitado, y nunca los nombres de sus actividades ni sus notas.
- **Con una cuenta, recibe un correo de bienvenida. Solo le enviamos guías, vídeos o artículos del diario si se suscribe a ellos**, y puede darse de baja en cualquier momento. Resend entrega estos correos.
- Usamos un pequeño número de proveedores de servicios (indicados abajo). No vendemos sus datos, no los compartimos con fines publicitarios y no le rastreamos entre otras apps y sitios web.

## Dónde se almacenan sus datos {#where-your-data-is-stored}

### En su iPhone {#on-your-iphone}

La App guarda sus datos en una base de datos en su iPhone. Esto incluye sus actividades, franjas horarias (las horas que registra), notas, seguimientos y entradas de seguimiento. Como otros datos de apps de su iPhone, esta base de datos se incluye en las copias de seguridad del propio iPhone (por ejemplo, la copia de seguridad de iCloud, si la utiliza), que Apple gestiona con su cuenta de Apple.

Si los activa, su **historial de ubicación y las lecturas de Salud** se guardan en una base de datos independiente en su iPhone que está **excluida de iCloud y de las copias de seguridad del dispositivo**. Por ello, un iPhone nuevo o restaurado empieza sin ellos, a menos que usted los traslade por sí mismo con **Exportar todos los datos de extensiones** (véase «Sus derechos y opciones»).

### Uso de Cadence sin cuenta {#using-cadence-without-an-account}

Puede elegir **Continuar sin cuenta** al iniciar la App. Sus datos permanecen entonces únicamente en su iPhone: nada de lo que registre se envía a nuestros servidores y no hay inicio de sesión. Si pierde o borra su iPhone, no podemos recuperar esos datos. Las extensiones necesitan una cuenta. Los informes de fallos, las analíticas de producto y las mediciones de rendimiento (descritos más abajo) también se aplican sin cuenta; nunca contienen el contenido que usted registra. Puede crear una cuenta más adelante en Ajustes.

### En su cuenta de Cadence (Sincronización en la nube) {#in-your-cadence-account-cloud-sync}

La **Sincronización en la nube** (Ajustes > General) determina si sus actividades, franjas horarias, notas, imágenes de las notas, seguimientos y entradas de seguimiento se copian también a su cuenta de Cadence en nuestros servidores.

- **Desactivada (la opción predeterminada, «modo local»).** Esos datos permanecen en su iPhone. No se suben. Su cuenta, su inicio de sesión y sus claves de cifrado siguen utilizando nuestros servidores (véase más abajo). Algunos análisis que se calculan en nuestros servidores requieren que la sincronización en la nube esté activada.
- **Al activarla.** Antes de subir nada, la App le pide que lo confirme. Después sube todo lo que registró mientras la sincronización estaba desactivada y copia el historial existente de su cuenta en su iPhone. Una pantalla «Sincronizando tus datos» muestra el progreso. Después, los nuevos cambios se suben en segundo plano.
- **Al desactivarla de nuevo.** La sincronización se detiene. No se elimina nada, ni en su iPhone ni en su cuenta: lo que ya se había subido permanece en su cuenta hasta que usted lo elimine o elimine su cuenta.
- **Uso de la app web.** La app web de Cadence solo muestra los datos que están en su cuenta de Cadence. Si inicia sesión en la app web con la misma cuenta, la App activa la sincronización en la nube y se lo comunica. Puede volver a desactivarla en Ajustes > General; la app web dejará entonces de recibir datos nuevos de su iPhone.
- **Varios dispositivos.** La sincronización en la nube aún se está completando. No confíe todavía en ella para mantener varios dispositivos perfectamente sincronizados; si edita los mismos datos en dos dispositivos, es posible que un cambio no aparezca en el otro.

### Datos que siempre van a nuestros servidores cuando tiene una cuenta {#data-that-always-goes-to-our-servers-when-you-have-an-account}

Incluso en modo local, la App utiliza nuestros servidores para:

- iniciar sesión y gestionar su cuenta (a través de Clerk, véase más abajo);
- sus **claves públicas** de cifrado, que los demás dispositivos que vincule necesitan para leer sus datos cifrados (las claves privadas nunca salen de sus dispositivos);
- vincular un nuevo dispositivo a sus claves de cifrado (no podemos leer las claves);
- las solicitudes de eliminación de la cuenta;
- a partir de la versión 0.15.0, el estado de su Cadence Pro y el acceso de asistencia o un informe de asistencia, si lo permite o lo envía (véase abajo);
- el correo de bienvenida, sus opciones de correo y los correos a los que se suscribe (véase «Correos de nuestra parte» abajo);
- a partir de la versión 0.15.0, las apps de IA que conecte, si conecta alguna (véase abajo);
- a partir de la versión 0.15.0, la dirección push de su iPhone, si activa las notificaciones de asistencia (véase «Notificaciones»).

## Información que recopilamos {#information-we-collect}

### Información de la cuenta {#account-information}

Cuando crea una cuenta, nuestro proveedor de autenticación Clerk procesa su dirección de correo electrónico, su nombre (si lo proporciona, o si procede de Apple o de Google cuando inicia sesión con ellos), su nombre de usuario, su foto de perfil (si la añade, o la que proporciona Google cuando inicia sesión con Google) y el identificador de la cuenta de Apple o de Google con la que inicia sesión. Puede iniciar sesión con **Iniciar sesión con Apple**, **Iniciar sesión con Google** o **su dirección de correo electrónico**: le enviamos por correo un código de un solo uso para iniciar sesión (las cuentas que ya tienen una contraseña también pueden usarla). Iniciar sesión con Apple le permite ocultarnos su dirección de correo electrónico. No recibimos su contraseña de Apple ni de Google. También almacenamos en Clerk pequeños ajustes de la cuenta, como si ha terminado la introducción, la versión de la App que utilizó por última vez y si utiliza la app web.

**Correos de nuestra parte**

Esto se aplica si tiene una cuenta.

- **Correo de bienvenida.** Una cuenta nueva recibe un correo de bienvenida, con un enlace a un breve vídeo de presentación, los primeros pasos y un enlace a sus opciones de correo. Es un mensaje de servicio sobre su cuenta y no contiene promoción, por lo que no necesita suscribirse para recibirlo.
- **Correos promocionales, solo si se suscribe.** Hay dos temas, **Guías y vídeos** y **Diario** (artículos nuevos). Ambos están desactivados salvo que los active: con una casilla al registrarse, que no está marcada de antemano, con los interruptores de Ajustes o en la página de preferencias de correo a la que enlazan nuestros correos.
- **Darse de baja.** Cada correo promocional tiene un enlace para darse de baja con un clic. También puede desactivar un tema en Ajustes o en la página de preferencias, o pedírnoslo en [admin@cadence.day](mailto:admin@cadence.day).
- **Registro de su elección.** Como prueba de lo que aceptó, guardamos en nuestros servidores, junto con su cuenta, su elección actual para cada tema y un historial de cada alta y baja, con su fecha y el lugar desde el que la hizo. También guardamos qué correos pusimos en cola o le enviamos, y cuándo, para que no reciba el mismo dos veces.
- **Enlaces.** Los enlaces de preferencias y de baja contienen un código aleatorio creado para su cuenta. No es su dirección de correo ni el identificador de su cuenta.
- **Entrega.** **Resend** entrega estos correos por nosotros. Recibe su dirección de correo y el propio correo, incluidos esos enlaces, y conserva registros de su entrega. Resend almacena estos datos en Estados Unidos ([Resend y el RGPD](https://resend.com/security/gdpr)).

### Su contenido de seguimiento del tiempo {#your-time-tracking-content}

- **Actividades**: nombre, color y orden. **Los nombres de las actividades se cifran en su dispositivo.**
- **Franjas horarias**: la hora de inicio y de fin de cada hora registrada y la actividad a la que pertenece. **No** están cifradas de extremo a extremo.
- **Notas**: **el texto de las notas se cifra en su dispositivo.** La hora a la que pertenece una nota no.
- **Imágenes de las notas** (hasta cuatro por nota, elegidas de su fototeca): **cifradas en su dispositivo antes de salir de él**, con una clave que solo tienen sus dispositivos vinculados. Antes se eliminan los datos de ubicación y de cámara almacenados dentro de la foto. La App sube el archivo cifrado a un espacio de almacenamiento privado de su cuenta de Cadence solo cuando la sincronización en la nube está activada; no podemos abrirlo. Lo que sí podemos ver es de carácter técnico: el tamaño de los archivos, el ancho y el alto de la imagen, su posición en la nota y cuándo se añadió. La descripción de la imagen (texto alternativo) se cifra igual que el texto de las notas.
- **Seguimientos y entradas de seguimiento**, incluidos los módulos (por ejemplo, el ánimo o la energía) y los momentos (por ejemplo, el título de una película, su valoración y lo que usted escribió sobre ella): **no** están cifrados de extremo a extremo.

Este contenido permanece en su iPhone a menos que la sincronización en la nube esté activada (o que utilice la app web, que lo lee de su cuenta).

### Suscripción a Cadence Pro {#cadence-pro-subscription}

Esto se aplica a partir de la versión 0.15.0 de la App. Puede suscribirse en la App del iPhone o en la app web de Cadence.

- **En la App del iPhone, Apple** vende la suscripción y se encarga del pago, conforme a su acuerdo con Apple. No recibimos los datos de su tarjeta ni de su banco.
- **En la app web, vendemos nosotros la suscripción** (Cadence es el vendedor, también llamado «merchant of record»), mediante un pago proporcionado por **RevenueCat**, que usa **Stripe** para procesar el cobro. El pago le pide su dirección de correo, sus datos de pago y los datos de la dirección de facturación necesarios para calcular el impuesto; rellena su país a partir de su dirección IP, y puede cambiarlo. **Stripe** procesa sus datos de pago. Ni nosotros ni RevenueCat recibimos el número de su tarjeta. RevenueCat usa la dirección de correo que introduce para enviarle recibos y correos sobre su suscripción, como su confirmación, las renovaciones y los problemas de pago, cada uno con un enlace para gestionarla. Si introduce un código de descuento, RevenueCat recibe el código y lo aplica. Stripe también usa la información de pago para prevenir el fraude, conforme a su propia política de privacidad.
- **RevenueCat** informa a la App y a nuestros servidores de si Cadence Pro está activo. Recibe el **identificador de su cuenta de Cadence** y su **información de compra**, de Apple o de su propio pago en la web: el producto, el precio, la moneda y el país, cualquier código de descuento, las fechas de compra, renovación, vencimiento, cancelación o reembolso, y si está en una prueba gratuita. Como en cualquier conexión a internet, también recibe su dirección IP y datos técnicos como las versiones de la App y del sistema operativo. Cuando ha iniciado sesión sin una suscripción activa, la App sigue preguntando a RevenueCat si hay una compra, por lo que RevenueCat recibe también entonces el identificador de su cuenta.
- **No** enviamos a RevenueCat su nombre, su dirección de correo ni nada de lo que registra en Cadence, y no lo usamos para publicidad. En la web, es usted quien introduce su dirección de correo en el pago de RevenueCat.
- **En nuestros servidores** conservamos, junto con el identificador de su cuenta, el estado de su suscripción: el producto, la tienda, si está activa, en periodo de prueba, en renovación o cancelada, las fechas relacionadas y el enlace para gestionarla. También conservamos los mensajes que nos envía RevenueCat sobre cambios en ella. No incluyen el precio.
- Si utiliza la App sin una cuenta, no puede suscribirse y la App no se pone en contacto con RevenueCat.

### Acceso de asistencia e informes de asistencia (opcional) {#support-access-and-support-reports-optional}

Esto se aplica a partir de la versión 0.15.0 de la App, y solo si tiene una cuenta. Existe para que podamos ayudarle con un problema.

**Acceso de asistencia.** Nuestro servicio de asistencia puede solicitar ver su cuenta, indicando un motivo como la sincronización o la falta de nombres. La solicitud aparece en la App. **No se muestra nada a la asistencia a menos que usted lo permita.**

- **Duración:** 1 hora. Puede ampliarla a 4 o 24 horas, contadas desde el momento en que lo permitió, y puede detenerla en cualquier momento en **Ajustes > Ayuda > Acceso de asistencia**. Después, la asistencia tiene que volver a solicitarlo.
- **Lo que puede ver la asistencia**, a partir de los datos de su cuenta de Cadence: los colores, los iconos, el orden y el estado de sus actividades; las horas que registró en los últimos 14 días y a qué actividad pertenecen; si el nombre de cada actividad está cifrado, sin cifrar o vacío; y datos técnicos, como cuántas notas, entradas de módulos y dispositivos vinculados tiene, qué módulos integrados utiliza, si tiene Cadence Pro y cuándo llegaron datos por última vez. Si envió un informe de asistencia, también pueden verlo.
- **Lo que no puede ver la asistencia:** los nombres de las actividades, el texto de las notas, las imágenes, lo que introdujo en módulos y momentos, los nombres de los módulos que creó y sus claves de cifrado. La vista es de **solo lectura**: la asistencia no puede cambiar nada.
- **Lo que usted puede comprobar:** la App muestra una lista de las solicitudes pasadas y de cada vez que la asistencia abrió algo.

**Informes de asistencia.** Puede enviar un informe usted mismo en **Ajustes > Ayuda**. La App le muestra el informe completo antes de enviarlo. Contiene la versión de la App, el sistema operativo, el idioma y la zona horaria, el estado de la sincronización en la nube, si este dispositivo tiene claves de cifrado, si el nombre de cada actividad era visible, estaba en blanco o era ilegible (nunca el nombre) y los mensajes de error recientes. La App elimina los nombres de las actividades de los mensajes de error, pero le rogamos que los lea antes de enviar. Al enviar el informe, la asistencia puede abrirlo, sin una solicitud aparte.

### Extensiones: Calendario, Ubicación y Apple Salud (opcional) {#extensions-calendar-location-and-apple-health-optional}

Las extensiones añaden información junto a las horas que usted registra. Cada una está **desactivada hasta que usted la active** en **Ajustes > Extensiones**, necesita una cuenta, y iOS le pide permiso la primera vez. La página de cada extensión en Ajustes muestra qué puede leer, dónde se guardan sus datos y cómo eliminarlos. Lo que leen las tres extensiones integradas permanece en su iPhone y **nunca se sube** a nuestros servidores; no forma parte de la sincronización en la nube.

#### Calendario {#calendar}

- La App **lee** los eventos de los calendarios de su iPhone (título, hora de inicio y de fin, y color del calendario) para mostrarlos junto a la hora que usted abre y en la agenda de ese día.
- Los eventos se leen en directo desde su iPhone cada vez que se muestran y se conservan únicamente en memoria. La App **nunca los almacena, sincroniza ni sube**, y nunca crea, modifica ni elimina eventos del calendario. No accede a Recordatorios.
- Desactívela en Ajustes > Extensiones > Calendario y retire el acceso en Ajustes de iOS > Privacidad y seguridad > Calendarios.

#### Ubicación {#location}

- La App solicita acceso a la ubicación únicamente **Al usar la app**. Nunca solicita el acceso «Siempre» y no registra su ubicación en segundo plano.
- Cuando registra una hora, la App lee su posición actual **una sola vez**, con precisión aproximada (unos 100 metros, sin precisión de navegación; se respeta el interruptor «Ubicación precisa» de iOS), y la guarda como el lugar de esa hora, para que la App pueda mostrar en un mapa dónde ocurrieron sus horas.
- **El historial de ubicación se almacena únicamente en su iPhone**, en la base de datos excluida de las copias de seguridad. **Nunca se sube** a nuestros servidores. El propio mapa se dibuja en su iPhone con Apple Maps.
- Desactivar Ubicación detiene el registro y conserva el historial. **Ajustes > Extensiones > Ubicación > Eliminar historial de ubicación** lo elimina. El historial de ubicación se conserva hasta que usted lo elimine o elimine la App.

#### Apple Salud {#apple-health}

- La App **lee** estos tipos de datos de Apple Salud, como totales por hora: frecuencia cardiaca, frecuencia cardiaca en reposo, variabilidad de la frecuencia cardiaca, pasos, distancia caminando y corriendo, distancia en bicicleta, pisos subidos, minutos de ejercicio, horas de pie, energía activa, sueño, entrenamientos y minutos de atención plena. Usted elige cuáles en la hoja de permisos de iOS. No lee nada más, ni historiales clínicos.
- **Nunca escribe nada en Apple Salud.** iOS exige que la App incluya una descripción para escribir en Salud porque la App tiene el permiso (entitlement) de HealthKit, pero la App no lo utiliza.
- **Los datos de Salud se almacenan únicamente en su iPhone**, en la base de datos excluida de las copias de seguridad. **Nunca se suben** a nuestros servidores y no forman parte de la sincronización en la nube.
- Los datos de Salud **no se utilizan para publicidad, marketing ni minería de datos, no se venden, no se comparten con ningún tercero** y no se utilizan para ningún fin distinto de mostrárselos a usted en la App.
- **Ajustes > Extensiones > Salud > Eliminar historial de Salud** los elimina. También puede retirar el acceso en cualquier momento en la app Salud (Compartir > Apps > Cadence). Las lecturas de Salud se conservan hasta que usted las elimine o elimine la App.

### Servicios conectados: GitHub, Linear, Spotify y Strava (opcional) {#connected-services-github-linear-spotify-and-strava-optional}

Estas extensiones muestran lo que usted hizo en otro servicio junto a las horas que registra. Solo funcionan después de que usted **conecte su propia cuenta** en **Ajustes > Extensiones**, en la página de inicio de sesión de ese servicio. Solo están disponibles en la App para iPhone.

| Servicio | Qué lee la App | Para qué sirve |
| --- | --- | --- |
| **GitHub** | El identificador y el nombre de su cuenta; sus commits (identificador, título y hora); las pull requests que abrió, fusionó o revisó (número, título, enlace y horas); y su repositorio y organización, incluido si el repositorio es privado. **Nunca su código.** | Los commits y las pull requests de una hora |
| **Linear** | Las incidencias (issues) que se le han asignado: identificador, título, enlace, cuándo se iniciaron y se completaron, puntos, y los nombres del proyecto y del equipo | Las incidencias que inició o completó en una hora o en un día |
| **Spotify** | Las canciones que reprodujo más recientemente (hasta 50): título, artista, enlace, duración y cuándo las reprodujo | La música que escuchó en una hora |
| **Strava** | Sus actividades en torno a la hora que abre: nombre, deporte, hora de inicio, tiempo en movimiento y distancia. **No sus rutas ni su frecuencia cardiaca.** | Las actividades que inició en una hora |

- **Solo lectura.** La App no puede crear, modificar ni eliminar nada en estos servicios.
- **El permiso puede ser más amplio que lo que lee la App.** El permiso de GitHub para los commits también abarca los archivos de los repositorios que usted elija, y el de Linear abarca todo lo que usted puede leer allí. La App solicita a estos servicios únicamente lo que indica la tabla.
- **No se almacena.** La App lee esta información cuando se la muestra a usted. La mantiene en la memoria de su iPhone mientras está en pantalla y hasta dos minutos, para no tener que pedirla dos veces, y nunca la guarda. No forma parte de la sincronización en la nube, de las exportaciones, de las analíticas ni de los informes de fallos, y nunca la recibimos.
- **Su inicio de sesión** en cada servicio se guarda en el almacenamiento seguro de su iPhone (el llavero, Keychain), solo en ese iPhone y no en las copias de seguridad. Para **Spotify y Strava** utiliza una app que usted mismo registra en ellos. Su Client ID y, en el caso de Strava, su Client Secret se guardan en el mismo lugar y se envían únicamente a ese servicio.
- **El inicio de sesión en GitHub y Linear pasa por nuestro servidor.** Estos servicios exigen un secreto que no puede guardarse en una app. Nuestro servidor transmite su inicio de sesión al servicio y de vuelta a su iPhone cuando usted se conecta, cuando el inicio de sesión se renueva y cuando se desconecta. No lo almacena ni lo escribe en sus registros, que solo anotan de qué servicio se trataba y si el paso funcionó. No lo utilizamos para leer su cuenta. Los inicios de sesión de Spotify y Strava no pasan por nuestro servidor.
- **Lo que averigua el servicio.** Su iPhone se pone en contacto directamente con el servicio, por lo que este recibe su dirección IP y ve qué app solicita qué. El servicio trata esto, y su cuenta, conforme a su propia política de privacidad: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Desconexión.** **Ajustes > Extensiones**, luego el servicio y después **Desconectar** elimina el inicio de sesión de su iPhone. En el caso de GitHub, Linear y Strava, la App también solicita al servicio que lo cancele. Spotify no ofrece ninguna forma de hacerlo desde la App, por lo que también puede retirar el acceso en su cuenta de Spotify. **Desconectar y eliminar datos** elimina además el Client ID y el Client Secret que usted introdujo. Cerrar sesión en Cadence elimina todo esto de su iPhone, y eliminar su cuenta también.

### Apps de IA conectadas (opcional) {#connected-ai-apps-optional}

Esto se aplica a partir de la versión 0.15.0 de la App. Puede conectar una app de IA, como Claude, ChatGPT o Cursor, a su cuenta de Cadence y preguntarle por el tiempo que ha registrado. En la app de IA, añade un conector con la dirección `https://app.cadence.day/mcp` e inicia sesión con su cuenta de Cadence. Solo pueden conectarse las apps de IA que figuran en la lista de Cadence. Las gestiona en **Ajustes > Privacidad > Apps de IA conectadas**, en la App del iPhone y en la app web.

Una app de IA lee lo que hay en su cuenta de Cadence en nuestros servidores, por lo que la sincronización en la nube debe estar activada. Lo que registre mientras la sincronización en la nube está desactivada se queda en su iPhone, y ninguna app de IA puede leerlo.

- **Inicio de sesión.** Inicia sesión a través de Clerk, nuestro proveedor de autenticación, con OAuth. La app de IA recibe un token de acceso a su cuenta de Cadence, nunca su contraseña. Nuestro servidor comprueba el token con Clerk en cada solicitud.
- **Lo que puede leer una app de IA.** Usted lo elige para cada app por separado, en la pantalla de esa app:
  - **Tiempo registrado** (activado al conectar): cuándo empieza y termina cada uno de sus intervalos de tiempo, con un código en lugar del nombre de la actividad, y los totales calculados a partir de ellos.
  - **Actividades** (activado al conectar): el color y el icono de cada actividad, y si está archivada, con el mismo código.
  - **Nombres de las actividades** (desactivado hasta que lo active): solo los nombres que elija compartir, uno por uno, y que puede reformular para la app de IA. **Un nombre compartido no está cifrado de extremo a extremo.** Se envía a Cadence y se guarda en nuestros servidores como texto legible, y toda app de IA conectada que pueda ver nombres puede leerlo. Se elimina de nuestros servidores en cuanto ninguna app conectada puede ver nombres.
  - **Hasta cuándo hacia atrás:** los últimos 30 días, 90 días (por defecto), 1 año o todo.
- **Lo que una app de IA nunca puede leer:** sus notas, las imágenes de las notas, los módulos y momentos, los nombres de actividades que no comparte (siguen cifrados), los datos de su cuenta y sus claves de cifrado. Solo puede leer: no puede crear, cambiar ni eliminar nada en Cadence.
- **El proveedor de IA.** Lo que Cadence devuelve a una app de IA lo recibe la empresa que la gestiona, conforme a su acuerdo con esa empresa y a su política de privacidad, no la nuestra. La app de IA puede tener otras herramientas capaces de transmitir lo que lee, y no podemos impedirlo. Cuando pausa o desconecta una app, lo que ya recibió no se elimina.
- **El alojamiento de Expo transmite las solicitudes.** Nuestra dirección `app.cadence.day` está alojada por Expo, cuyo alojamiento funciona sobre Cloudflare. Cada solicitud de una app de IA, con su token de acceso y la dirección IP de la que procede, pasa por el alojamiento de Expo hasta nuestro servidor en Supabase, y la respuesta vuelve por el mismo camino. Nuestro código allí no guarda nada ni registra nada de la solicitud ni de la respuesta. Expo puede registrar datos técnicos de cada solicitud, como su hora y su dirección, conforme a su propia política de privacidad.
- **El registro de accesos.** De cada solicitud que hace una app de IA, guardamos la hora, qué app era, qué pidió (por ejemplo «leer su tiempo registrado»), cuántos resultados recibió y si se permitió o se rechazó y por qué. Nunca guardamos las preguntas que le hace a la app de IA, los detalles de la solicitud ni las respuestas. Puede ver las últimas 20 solicitudes de cada app en su pantalla. **El registro de accesos se elimina a los 90 días.**
- **Lo que guardamos de cada conexión:** el nombre y la dirección web de la app, lo que le permite ver y hasta cuándo hacia atrás, si está activa, pausada o desconectada, y cuándo la conectó y la usó por última vez. Lo guardamos hasta que elimine su cuenta. El registro técnico de nuestro servidor anota el tipo de solicitud, si se permitió y cuánto tardó, nunca quién preguntó, qué app era ni qué se preguntó o se respondió.
- **Pausar y desconectar.** **Permitir que las apps de IA lean mis datos** pausa todas las apps a la vez. En la pantalla de cada app puede desactivar lo que puede ver, pausarla o desconectarla. Un cambio se aplica desde la siguiente solicitud de la app. Una app desconectada es rechazada, aunque vuelva a iniciar sesión, hasta que la permita de nuevo, y entonces no ve ningún nombre de actividad hasta que los vuelva a activar. Una app que no se usa durante 90 días se pausa automáticamente. Desconectar bloquea la app en Cadence de inmediato; también puede quitar Cadence en los ajustes de la propia app de IA.

### Cámara y fotos {#camera-and-photos}

- **Cámara**: para escanear el código QR cuando vincula un nuevo dispositivo a sus claves de cifrado y para hacer una foto de perfil si usted lo decide.
- **Fototeca**: para elegir una foto de perfil y para añadir imágenes a sus notas. La App solo lee las imágenes que usted elige; no guarda nada en su fototeca.

La App no accede a sus contactos ni a su micrófono, y no graba audio.

### Notificaciones {#notifications}

El recordatorio diario opcional se programa en su iPhone. No utiliza notificaciones push.

**Notificaciones de asistencia (opcional).** Esto se aplica a partir de la versión 0.15.0 de la App del iPhone, y solo si tiene una cuenta. Puede pedir que se le avise cuando nuestra asistencia solicite ver su cuenta: active **Avisarme cuando asistencia pregunte** en **Ajustes > Ayuda > Acceso de asistencia**, o justo después de enviar un informe de asistencia, y permita las notificaciones cuando iOS se lo pida. Solo entonces la App obtiene una dirección push para este iPhone y la guarda en nuestros servidores, con el identificador de su cuenta y un identificador aleatorio que la App crea para este iPhone (no el identificador de Apple para su dispositivo).

- **Cómo se envía.** Cuando la asistencia solicita ver su cuenta, nuestro servidor envía la notificación «Cadence support has a question for you» mediante el **servicio push de Expo**, que la pasa al **Apple Push Notification service**, que la entrega a su iPhone. Reciben la dirección push y esa frase. La notificación nunca dice de qué trata la solicitud y no contiene nada de lo que registra. Recibe como máximo una por solicitud. Al tocarla, abre la solicitud en la App; nunca permite nada por sí sola.
- **Desactivarla.** Si la desactiva, cierra sesión o elimina su cuenta, la dirección push se elimina de nuestros servidores, y la App también le indica a iOS que no admita más notificaciones push para ella. Este segundo paso funciona sin conexión, así que no recibe más notificaciones aunque no se pueda contactar con nuestro servidor.
- **Si nuestro servidor no responde cuando cierra sesión.** La App espera hasta 4 segundos. Si nuestro servidor no ha respondido para entonces, igualmente no recibe más notificaciones, pero la dirección push puede quedarse en nuestros servidores hasta que vuelva a abrir la App en este iPhone con la misma cuenta, otra cuenta active las notificaciones de asistencia en este iPhone, Expo informe de que la dirección ya no es válida, o pasen 120 días. Para ese reintento, la App conserva en el iPhone solo el identificador de su cuenta, nunca su inicio de sesión.
- **Caducidad.** Una dirección push que la App no ha confirmado en 120 días se elimina. Una cuenta conserva direcciones push de 10 iPhone como máximo; se eliminan primero las que llevan más tiempo sin verse.

### Analíticas de producto (PostHog) {#product-analytics-posthog}

Para comprender cómo se utiliza la App y mejorarla, la App para iPhone envía eventos de uso a PostHog cada vez que se ejecuta, con o sin cuenta: por ejemplo, que la App se instaló, se actualizó, se abrió o pasó a segundo plano, y qué pantallas se vieron, junto con información del dispositivo y de la app (modelo del dispositivo, sistema operativo y versión, versión de la app, idioma y un identificador aleatorio creado por PostHog en su dispositivo). Este identificador aleatorio **no está vinculado a su cuenta ni a su identidad**: la App nunca le dice a PostHog quién es usted, y los eventos no se utilizan para rastrearle en las apps o sitios web de otras empresas ni para publicidad. La App no envía su nombre, correo electrónico, identificador de la cuenta de Cadence, nombres de actividades, notas, imágenes, eventos del calendario, ubicación, datos de Salud ni ningún contenido que usted registre, y no graba su pantalla. Los enlaces que abren la App se despojan de sus partes privadas antes de enviar cualquier evento. Estas analíticas no se utilizan en la app web. Utilizamos la nube de la UE de PostHog, que almacena estos datos en la UE (Fráncfort, Alemania).

### Informes de fallos y diagnósticos (Sentry) {#crash-reports-and-diagnostics-sentry}

Cuando la App falla o encuentra un error, incluido un fallo al cifrar o descifrar sus datos, envía un informe a Sentry para que podamos corregir el problema. Un informe contiene detalles técnicos: el tipo y el mensaje del error, dónde se produjo en el código de la App, las versiones de la App y del sistema operativo y el modelo del dispositivo, y una breve lista de los pasos técnicos recientes de la App. Antes de que un informe salga de su iPhone, la App elimina las direcciones de correo electrónico, los identificadores de cuenta y de registros, los tokens de inicio de sesión, los datos cifrados y campos como el texto de las notas, nombres, títulos y ubicaciones. Los informes **nunca** contienen sus claves de cifrado, capturas de pantalla de la App ni el contenido que usted registra, y no están vinculados a su cuenta.

### Rendimiento de la app (Expo) {#app-performance-expo}

La App envía mediciones de rendimiento a Expo, la plataforma sobre la que está construida: por ejemplo, cuánto tarda la App en iniciarse y en mostrar una pantalla, con el nombre de la pantalla, el modelo del dispositivo, el sistema operativo y la versión de la app. Estas mediciones no contienen su contenido.

## Cómo utilizamos su información {#how-we-use-your-information}

Utilizamos su información para:

- proporcionar la App y su cuenta, incluidos el inicio de sesión, la sincronización en la nube, la app web y la vinculación de dispositivos;
- mostrar sus actividades, su tiempo, notas, imágenes, seguimientos, análisis y, si los activa, los eventos de su calendario, el mapa, las lecturas de Salud y la información de los servicios que conecte;
- prestar Cadence Pro si se suscribe, en la App o en la web, y aplicar los límites del plan gratuito;
- responder a las apps de IA que conecte, solo con lo que usted les permita ver, y mostrarle lo que han pedido;
- ayudarle cuando acude a la asistencia, con el acceso que usted permite o el informe que envía;
- enviarle el correo de bienvenida y, si se suscribe, guías, vídeos y artículos del diario;
- encontrar y corregir problemas, y mejorar la App.

No vendemos, alquilamos ni compartimos sus datos personales con otros para su publicidad o marketing, y no le rastreamos entre las apps o sitios web de otras empresas. Resend envía nuestro propio correo en nuestro nombre, como nuestro proveedor de servicios. Solo podemos revelar datos cuando la ley lo exija (por ejemplo, para cumplir una orden judicial válida).

## Bases jurídicas {#legal-bases}

En virtud del Reglamento General de Protección de Datos de la UE (RGPD), nos basamos en estas bases jurídicas:

- **Para prestar el servicio al que usted se ha suscrito (ejecución de un contrato):** su cuenta y su inicio de sesión, las claves de cifrado y la vinculación de dispositivos, la sincronización en la nube, las imágenes de las notas y la app web, Cadence Pro, su pago en la web y el estado de su suscripción, el correo de bienvenida, la exportación de datos y la eliminación de la cuenta.
- **Nuestro interés legítimo en mantener Cadence en funcionamiento y mejorarlo:** los informes de fallos y diagnósticos (Sentry), las analíticas de producto (PostHog) y las mediciones de rendimiento (Expo). Estos nunca incluyen el contenido que usted registra.
- **Su consentimiento:** Calendario, Ubicación y Apple Salud. Usted mismo los activa, iOS le pide permiso y puede retirarlo en cualquier momento en Ajustes > Extensiones, en Ajustes de iOS o en la app Salud. Retirarlo no afecta a lo que se registró antes; utilice las opciones de eliminación para borrarlo.
- **Su consentimiento, también para los servicios conectados:** GitHub, Linear, Spotify y Strava. Usted conecta cada uno por sí mismo y puede desconectarlo en cualquier momento en Ajustes > Extensiones.
- **Su consentimiento, para el acceso de asistencia y los informes de asistencia:** usted permite cada solicitud, o envía cada informe, por sí mismo. Puede detener el acceso de asistencia en cualquier momento en Ajustes > Ayuda > Acceso de asistencia. Lo mismo se aplica a las notificaciones de asistencia: usted mismo las activa y puede desactivarlas en cualquier momento en Ajustes > Ayuda > Acceso de asistencia.
- **Su consentimiento, para los correos promocionales:** guías, vídeos y artículos del diario. Usted se suscribe a cada tema y puede retirar su consentimiento en cualquier momento, como se describe en «Correos de nuestra parte». Retirarlo no afecta a los correos enviados antes.
- **Su consentimiento, para las apps de IA conectadas:** usted mismo conecta cada app de IA, elige lo que puede ver y elige cada nombre de actividad que comparte. El registro de accesos forma parte de esto, para que pueda ver lo que ha pedido cada app. Puede retirar su consentimiento en cualquier momento desactivando un tipo, pausando una app, pausando todas las apps o desconectando una en Ajustes > Privacidad > Apps de IA conectadas. Retirarlo no afecta a lo que una app recibió antes.
- **Obligaciones legales:** cuando la ley nos obliga a conservar o revelar información, incluida la de poder demostrar que usted consintió recibir correos.

## Proveedores de servicios {#service-providers}

Contamos con los siguientes proveedores para hacer funcionar Cadence. Cada uno procesa datos únicamente para prestarnos su servicio, conforme a su propia política de privacidad:

- **Clerk**: inicio de sesión y gestión de la cuenta (correo, nombre, nombre de usuario, foto de perfil, identificador de la cuenta de Apple o Google, ajustes de la cuenta) y, a partir de la versión 0.15.0, el inicio de sesión de las apps de IA que conecte y la comprobación de sus tokens de acceso. [Política de privacidad de Clerk](https://clerk.com/privacy)
- **Supabase**: nuestra base de datos, el almacenamiento de archivos y las funciones de servidor (los datos sincronizados de su cuenta y las imágenes cifradas cuando la sincronización en la nube está activada, las claves públicas de cifrado, el estado de Cadence Pro, el acceso y los informes de asistencia, las opciones de correo y su envío, las direcciones push de las notificaciones de asistencia, las apps de IA conectadas, su registro de accesos y los nombres que comparte con ellas, la eliminación de la cuenta). [Política de privacidad de Supabase](https://supabase.com/privacy)
- **PostHog**: analíticas de producto, como se ha descrito arriba, en su nube de la UE. [Política de privacidad de PostHog](https://posthog.com/privacy)
- **Sentry**: informes de fallos y diagnósticos, como se ha descrito arriba. [Política de privacidad de Sentry](https://sentry.io/privacy/)
- **Expo**: las actualizaciones de la App y las mediciones de rendimiento, como se ha descrito arriba, y el alojamiento de la app web en `app.cadence.day`, que a partir de la versión 0.15.0 también transmite a nuestro servidor las solicitudes de las apps de IA conectadas. El alojamiento de Expo funciona sobre Cloudflare. A partir de la versión 0.15.0, el servicio push de Expo también envía las notificaciones de asistencia, si las activa (la dirección push de su iPhone y la frase de la notificación). [Política de privacidad de Expo](https://expo.dev/privacy)
- **RevenueCat** (a partir de la versión 0.15.0): el estado de la suscripción y el pago en la web, como se ha descrito arriba (identificador de la cuenta, información de la compra y, en la web, su dirección de correo y cualquier código de descuento). [Política de privacidad de RevenueCat](https://www.revenuecat.com/privacy)
- **Stripe** (a partir de la versión 0.15.0): procesa el pago cuando se suscribe en la web, como se ha descrito arriba (sus datos de pago y los datos de la dirección de facturación). [Política de privacidad de Stripe](https://stripe.com/privacy)
- **Resend**: entrega de correo, como se describe en «Correos de nuestra parte» (su dirección de correo y los correos que le enviamos). [Política de privacidad de Resend](https://resend.com/legal/privacy-policy)
- **Apple**: la App Store y las compras dentro de la app, Iniciar sesión con Apple, Apple Push Notification service (para las notificaciones de asistencia, si las activa), Calendario, Salud, Mapas de Apple y la copia de seguridad de iCloud, conforme a su acuerdo con Apple.
- **Google**: Iniciar sesión con Google, si lo utiliza, conforme a su acuerdo con Google.

**GitHub, Linear, Spotify y Strava** no son nuestros proveedores de servicios. Si conecta alguno, su iPhone lee de su cuenta allí, conforme a su propio acuerdo con ese servicio. No les enviamos nada de lo que usted registra en Cadence. Nuestra función de servidor para iniciar sesión en GitHub y Linear se ejecuta en Supabase.

**Las apps de IA que conecte** tampoco son nuestros proveedores de servicios. La empresa que gestiona cada una recibe lo que Cadence le devuelve, conforme a su propio acuerdo con esa empresa.

## Transferencias internacionales de datos {#international-data-transfers}

Procuramos que sus datos se traten en la Unión Europea, que es nuestro mercado principal. Por ejemplo, nuestras analíticas de producto se almacenan en la nube de la UE de PostHog, en Fráncfort, Alemania. Algunos de nuestros proveedores tienen su sede en otros países o usan infraestructura en ellos. Clerk, Sentry, Expo, RevenueCat, Resend y Stripe, por ejemplo, son empresas estadounidenses. También damos servicio a usuarios en Estados Unidos y en Asia (Singapur), por lo que sus datos también pueden tratarse allí.

Cuando los datos personales procedentes de la UE se transfieren fuera de la UE, nuestros proveedores declaran en su propia documentación pública que protegen la transferencia de la siguiente manera:

- **Clerk**: cláusulas contractuales tipo de la UE y autocertificación en el Marco de Privacidad de Datos UE-EE. UU. ([DPA de Clerk](https://clerk.com/legal/dpa)).
- **Supabase**: cláusulas contractuales tipo de la UE ([DPA de Supabase](https://supabase.com/legal/dpa)).
- **Sentry**: el Marco de Privacidad de Datos UE-EE. UU., con las cláusulas contractuales tipo de la UE como respaldo ([DPA de Sentry](https://sentry.io/legal/dpa/)).
- **Expo**: el Marco de Privacidad de Datos UE-EE. UU., y cláusulas contractuales tipo u otros mecanismos adecuados cuando se requieran ([Política de privacidad de Expo](https://expo.dev/privacy)).
- **RevenueCat**: cláusulas contractuales tipo de la UE ([DPA de RevenueCat](https://www.revenuecat.com/dpa)).
- **Stripe**: el EU-U.S. Data Privacy Framework ([Política de privacidad de Stripe](https://stripe.com/privacy)).
- **Resend**: las cláusulas contractuales tipo de la UE y la certificación en el EU-U.S. Data Privacy Framework ([Resend y el RGPD](https://resend.com/security/gdpr), [DPA de Resend](https://resend.com/legal/dpa)).
- **PostHog**: los datos se almacenan en su nube de la UE ([Guía de RGPD de PostHog](https://posthog.com/docs/privacy/gdpr-compliance)).

Si conecta GitHub, Linear, Spotify o Strava, su iPhone se pone en contacto directamente con ese servicio. Este puede procesar la solicitud fuera de la UE, por ejemplo en Estados Unidos, conforme a su propia política de privacidad. Lo mismo se aplica a la empresa que gestiona una app de IA que conecte, y a lo que recibe de Cadence. Las solicitudes de las apps de IA pasan por el alojamiento de Expo, que funciona sobre la red de Cloudflare y puede tratarlas fuera de la UE.

Puede pedirnos más información sobre estas garantías en [admin@cadence.day](mailto:admin@cadence.day).

## Seguridad de los datos {#data-security}

- Todo el tráfico entre la App y nuestros servidores se cifra en tránsito con TLS.
- Nuestro proveedor de bases de datos cifra los datos almacenados en reposo.
- **Los nombres de las actividades, el texto de las notas y las imágenes de las notas están cifrados de extremo a extremo** con AES-256-GCM: se cifran en su dispositivo antes de guardarse o subirse, y solo sus dispositivos tienen las claves privadas necesarias para leerlos. Nosotros no podemos leerlos.
- **Los demás datos no están cifrados de extremo a extremo**: esto incluye las horas de sus franjas horarias, los colores de las actividades, las entradas de seguimiento, los datos de su cuenta y cualquier otro dato que no se indique arriba como cifrado. En nuestros servidores, están protegidos por controles de acceso y por el cifrado en reposo descrito arriba. El historial de ubicación y las lecturas de Salud nunca llegan a nuestros servidores; en su iPhone están protegidos por la propia protección de archivos de iOS.
- Sus claves privadas de cifrado se guardan en el almacenamiento seguro de su iPhone (el llavero, Keychain). Para utilizar sus datos en otro dispositivo, usted lo vincula: el nuevo dispositivo muestra un código QR, un dispositivo que ya tiene sus claves lo escanea y usted confirma que ambos dispositivos muestran el mismo número de seguridad. Las claves nunca se nos envían de una forma que podamos leer.

## Sus derechos y opciones {#your-rights-and-choices}

Usted puede:

- **Ver y corregir** sus datos en la App en cualquier momento.
- **Mantener sus datos en su iPhone** dejando desactivada la sincronización en la nube, o detener la sincronización en cualquier momento.
- **Desactivar Calendario, Ubicación o Salud** en Ajustes > Extensiones, y retirar el permiso en Ajustes de iOS o en la app Salud.
- **Desconectar GitHub, Linear, Spotify o Strava** en Ajustes > Extensiones, y retirar el acceso de Cadence en su cuenta allí.
- **Pausar o desconectar apps de IA**, cambiar lo que puede ver cada una y ver lo que ha pedido cada una, en Ajustes > Privacidad > Apps de IA conectadas.
- **Dejar de recibir correos promocionales** con el enlace de baja de cualquiera de ellos, los interruptores de Ajustes o la página de preferencias de correo.
- **Eliminar** entradas individuales e imágenes, su historial de ubicación o su historial de salud en la App.
- **Exportar** sus datos:
  - **Ajustes > General > Exportar todos los datos** guarda las actividades, franjas horarias, notas, seguimientos y entradas de seguimiento de su iPhone, en formato legible (la App los descifra en su iPhone para el archivo). Si tiene imágenes en las notas, el archivo es un ZIP que también contiene las imágenes, descifradas en su iPhone, y una lista de las imágenes que no se hayan podido incluir (por ejemplo, una que aún no se haya descargado en este iPhone). El archivo se crea en su iPhone y se entrega a la hoja para compartir de iOS; no recibimos ninguna copia.
  - **Ajustes > Extensiones > Exportar todos los datos de extensiones** guarda su historial de ubicación y de Salud en un archivo protegido con una frase de contraseña que usted elige y que puede importar en otro iPhone. No podemos recuperar la frase de contraseña.
- **Eliminar su cuenta** (véase más abajo).
- **Pedirnos** acceder a sus datos, corregirlos, exportarlos o eliminarlos, o restringir su uso u oponerse a él. Una copia de los datos de su cuenta de Cadence incluye sus apps de IA conectadas bajo la clave `ai_apps`: cada conexión y sus ajustes, los nombres que comparte y el registro de accesos. También tiene derecho a presentar una reclamación ante una autoridad de protección de datos.

Para ejercer cualquiera de estos derechos, póngase en contacto con nosotros en: [admin@cadence.day](mailto:admin@cadence.day) o [dev@cadence.day](mailto:dev@cadence.day).

Dirección de la oficina: 2 Danziger Str, Berlin 10435, Alemania

## Eliminación de la cuenta {#account-deletion}

Puede eliminar su cuenta en la App: **Ajustes > Cuenta > Eliminar cuenta** (requiere conexión). Cuando lo confirma:

1. Su cuenta de inicio de sesión, incluida su foto de perfil, se elimina de nuestros servidores y de Clerk **de inmediato**, por lo que ya no podrá iniciar sesión.
2. Sus archivos en nuestro almacenamiento, incluidas las **imágenes que añadió a las notas**, se **eliminan de inmediato** y no pueden recuperarse.
3. El resto de los datos almacenados en su cuenta de Cadence queda **programado para su eliminación permanente 7 días después**.
4. La App cierra su sesión.

Los datos que se eliminan después de 7 días incluyen el estado de su suscripción, cualquier solicitud, vista e informe de asistencia, sus opciones de correo, su historial y nuestro registro de los correos puestos en cola o enviados a usted, y sus apps de IA conectadas, los nombres que comparte con ellas y su registro de accesos. Desde el momento en que lo confirma, las apps de IA conectadas son rechazadas. También pedimos a RevenueCat que elimine su registro sobre usted. **Eliminar su cuenta no cancela una suscripción a Cadence Pro**: si se suscribió en la App del iPhone, cancélela en los ajustes de su cuenta de Apple, o Apple seguirá cobrándole. Apple conserva su propio registro de sus compras. Si se suscribió en la web, cancélela en Ajustes > Suscripción antes de eliminar su cuenta. Stripe conserva su propio registro de sus pagos.

La eliminación de la cuenta no puede deshacerse desde la App. Los datos almacenados únicamente en su iPhone (incluidos el historial de ubicación y de Salud) no están en nuestros servidores; para eliminarlos de su iPhone, elimine la App. Las copias en sus propias copias de seguridad del iPhone las gestiona Apple con su cuenta de Apple. Sin una cuenta, **Ajustes > Eliminar los datos de este iPhone** elimina sus datos de la App.

## Conservación de los datos {#data-retention}

- **Los datos en su iPhone** permanecen allí hasta que usted los elimine, elimine la App o borre el dispositivo.
- **Los datos en su cuenta de Cadence** se conservan mientras exista su cuenta, y se eliminan como se describe en Eliminación de la cuenta. Una imagen que usted elimina en la App se retira del almacenamiento cuando la eliminación llega a nuestros servidores.
- **Los eventos del calendario** y lo que la App lee de **GitHub, Linear, Spotify y Strava** no los almacena la App en absoluto.
- **Sus inicios de sesión en servicios conectados** permanecen en el llavero de su iPhone hasta que se desconecte, cierre sesión o elimine su cuenta. Si elimina la App sin hacerlo, iOS puede conservarlos en el iPhone; la App los elimina la primera vez que utiliza un servicio conectado después de que usted vuelva a instalarla.
- **El estado de su suscripción** se conserva mientras exista su cuenta. Los mensajes que recibimos de RevenueCat se eliminan después de 90 días.
- **Apps de IA conectadas:** cada conexión y sus ajustes se conservan hasta que elimine su cuenta. Los nombres que comparte se eliminan en cuanto ninguna app conectada puede ver nombres. El registro de accesos se elimina a los 90 días.
- **Sus opciones de correo, su historial y nuestro registro de los correos que le enviamos** se conservan mientras exista su cuenta, también después de que se dé de baja, y se eliminan junto con el resto de los datos de su cuenta.
- **Los registros de Resend** de los correos los conserva Resend según sus propios plazos de conservación; indica 30 días para los datos de correo y de registro en sus planes Free, Pro y Scale ([Resend security](https://resend.com/security)).
- **Las direcciones push de las notificaciones de asistencia** se eliminan cuando las desactiva, cierra sesión o elimina su cuenta (con la excepción descrita en «Notificaciones»), y en cualquier caso cuando la App no las ha confirmado en 120 días.
- **Los informes de asistencia** se eliminan después de 30 días. **Las solicitudes de asistencia y la lista de lo que la asistencia abrió** se eliminan después de 12 meses.
- **Las analíticas, los informes de fallos y los datos de rendimiento** los conservan PostHog, Sentry y Expo durante el periodo de conservación establecido para nuestra cuenta con cada proveedor, y después se eliminan.
- Podemos conservar información durante más tiempo cuando la ley lo exija.

## Privacidad de los menores {#childrens-privacy}

La App no está dirigida a menores de 16 años. No recopilamos ni almacenamos a sabiendas información personal de menores.

## Jurisdicción {#jurisdiction}

Esta Política de privacidad se rige por las leyes de Alemania. Todas las controversias quedarán sometidas a la jurisdicción exclusiva de los tribunales de Berlín, Alemania.

## Cambios en esta política {#changes-to-this-policy}

Actualizamos esta política cuando la App cambia la forma en que trata los datos. La fecha de «Última actualización» que figura al principio indica cuándo cambió por última vez. Cuando un cambio sea significativo (por ejemplo, un nuevo tipo de datos o un nuevo proveedor de servicios), se lo comunicaremos en la App o por correo electrónico antes de que entre en vigor. Las versiones anteriores están disponibles previa solicitud en [admin@cadence.day](mailto:admin@cadence.day).

**Qué cambió el 26.12.2026, para la versión 0.15.0:** esta versión añade la suscripción a Cadence Pro en la web, mediante el pago de RevenueCat, con Stripe como nuevo proveedor de servicios que procesa el cobro, y lo que recibe cada uno, incluidos la dirección de correo y el código de descuento que introduce; y las apps de IA conectadas: lo que pueden y no pueden leer, los nombres que puede compartir y que se guardan como texto legible, el inicio de sesión mediante Clerk, el proveedor de IA, el alojamiento de Expo (sobre Cloudflare) como nueva parte que transmite las solicitudes, el registro de accesos y sus 90 días, pausar, desconectar, exportar y eliminar; y las notificaciones de asistencia, que usted mismo activa: la dirección push que entonces guardamos, el servicio push de Expo y el Apple Push Notification service como vía por la que se envían, y cuándo se elimina la dirección. La sección sobre notificaciones ya no dice que la App no solicita un token push. La versión 0.14.0 no se publicó: lo que la entrada de abajo describe para ella llega en la versión 0.15.0, y esta política dice ahora «a partir de la versión 0.15.0» en todo el texto.

**Qué cambió el 26.12.2026:** esta versión añade el correo: un correo de bienvenida para las cuentas nuevas, correos promocionales que solo recibe si se suscribe, el registro que guardamos de su elección y Resend como nuevo proveedor de servicios que entrega estos correos.

**Qué cambió el 25.12.2026, para la versión 0.14.0:** esta versión añade la suscripción a Cadence Pro, con RevenueCat como nuevo proveedor de servicios y lo que recibe; el acceso de asistencia, que usted permite durante un tiempo limitado; y los informes de asistencia, que usted mismo envía. Nada de esto se aplica en las versiones anteriores de la App.

**Qué más cambió el 25.12.2026:** esta versión añade GitHub, Spotify y Strava, que podrá conectar desde la próxima versión de la App, y explica con más detalle Linear: qué lee, cómo funciona el inicio de sesión y qué averigua cada servicio. Lo que la App lee de estos servicios se le muestra a usted, nunca se almacena y nunca se nos envía. Conectarlos es opcional.

**Qué cambió el 15.12.2026:** esta versión añade las extensiones Calendario, Ubicación y Apple Salud tal como se incluyen en Cadence 0.12.0 (Ubicación ahora lee su posición una sola vez cuando registra una hora, únicamente Al usar la app; Apple Salud lee los tipos indicados; el historial de ubicación y de Salud se excluye de las copias de seguridad); las imágenes de las notas, su cifrado y su lugar en su exportación y en la eliminación de la cuenta; el uso de Cadence sin cuenta; el inicio de sesión con un código enviado por correo y con Google; las analíticas de uso mediante PostHog descritas tal como funcionan; los informes de fallos mediante Sentry; y una exportación que se crea en su iPhone e incluye sus imágenes.

**Qué cambió el 14.11.2026:** esta versión describe el almacenamiento local y la sincronización en la nube, Ubicación y Apple Salud, el acceso a la cámara y a las fotos, PostHog, Sentry y Expo, qué datos están cifrados de extremo a extremo, la eliminación de la cuenta, las bases jurídicas en las que nos basamos y las transferencias internacionales de datos; y elimina RevenueCat, que la App no utilizaba en ese momento.

</div>
