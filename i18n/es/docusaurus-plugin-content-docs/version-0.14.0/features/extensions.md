import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Extensiones {#extensions}

[Abrir Extensiones en Cadence](https://app.cadence.day/settings/extensions) ([cómo funcionan estos enlaces](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Cómo funciona: abrir Extensiones en Ajustes, activar Calendario y ver sus eventos en una hora">
  Activa una extensión en Ajustes y luego toca una hora para ver lo que añade.
</HowItWorksClip>

Las extensiones añaden contexto a las horas que registras: tu calendario, dónde estuviste, qué hacía tu cuerpo o qué hiciste en otro servicio. Se ejecutan en tu iPhone, cada una es opcional y ninguna hace nada hasta que la activas o la conectas. **Las extensiones necesitan una cuenta**: sin ella no hay ninguna. Desde la versión 0.14.0 forman parte de [Cadence Pro](../faq/cadence-pro.md); las cuentas que ya existían las conservan gratis. En el plan gratuito, cada tarjeta indica **Pro**.

## La galería {#the-gallery}

Abre **Ajustes → Extensiones**. Cada extensión tiene su propia tarjeta con su estado, y puedes buscar en la lista.

| Extensión | Qué añade a una hora |
| --- | --- |
| [Calendario](#calendar) | Los eventos de tu calendario |
| [Apple Salud](#apple-health) | Tus lecturas de Apple Salud |
| [Ubicación](#location) | Dónde estuviste, en un mapa |
| [Strava](#strava) | Tus actividades |
| [Linear](#linear) | Tus incidencias |
| [GitHub](#github) | Tus commits y pull requests |
| [Spotify](#spotify) | La música que escuchaste |

Una tarjeta puede indicar:

- **Activada** o **Desactivada**: una extensión que usa tu iPhone. La activas con un interruptor.
- **Conectar**: una extensión que necesita tu cuenta en otro servicio.
- **Requiere permiso**: falta el acceso de iOS.

El sello marca una extensión **Certificada por Cadence**. Antes de la versión 0.14.0, una etiqueta **Vista previa** marca una extensión que pertenece a Cadence Pro y aún es gratuita; es el caso de Linear.

## Una página por extensión {#one-page-per-extension}

Toca una tarjeta para abrir su página. Tiene el interruptor o el botón **Conectar**, **Qué lee**, **Privacidad**, **Qué recoge** y, cuando la extensión guarda datos que puedes exportar o eliminar, **Datos**. Las extensiones con una vista de detalle también ofrecen **Vista previa**, que abre esa vista con datos de ejemplo, para que puedas mirar antes de activar nada.

Lo que añade una extensión aparece cuando tocas una hora. Usa **Editar widgets** ahí para elegir qué se muestra y en qué orden ([detalles de una hora](./activity-tracking.md#details-of-an-hour)).

## Calendario {#calendar}

Actívalo y iOS te pide acceso a tus calendarios. Cadence muestra entonces los eventos de la hora que abres, y una agenda de ese día.

- **Lee:** el título, la hora y el color del calendario de cada evento. No añade ni modifica eventos.
- **Guarda:** en ningún sitio. Los eventos se leen en directo desde tu iPhone y se mantienen solo en memoria.

## Apple Salud {#apple-health}

Actívala y iOS te pregunta qué puede leer Cadence. Una hora muestra entonces tus lecturas, y al tocar una se abren los últimos 7 días.

- **Lee:** frecuencia cardiaca, frecuencia cardiaca en reposo, variabilidad de la frecuencia cardiaca, pasos, distancia caminada y corrida, distancia en bicicleta, pisos subidos, minutos de ejercicio, horas de pie, energía activa, sueño, entrenamientos y minutos de atención plena. **Nunca escribe** en Apple Salud.
- **Guarda:** como totales por hora solo en tu iPhone, fuera de iCloud y de las copias de seguridad del dispositivo, hasta que los elimines. Cadence también copia tu historial existente, hasta tu lectura más antigua.
- **Elige qué se muestra:** los interruptores de **Métricas** ocultan una lectura. No impiden que Cadence la lea; para eso, cambia el acceso en la app Salud de Apple.

## Ubicación {#location}

Actívala y iOS pide acceso **Al usar la app**. Cadence nunca pide **Siempre** y no registra nada en segundo plano. Cuando registras una hora, lee tu posición una vez y la guarda como el lugar de esa hora. Toca el mapa de una hora para ver el recorrido de ese día y un mapa a pantalla completa.

- **Lee:** tu posición aproximada, en el momento en que registras una hora.
- **Guarda:** solo en tu iPhone, fuera de iCloud y de las copias de seguridad del dispositivo, hasta que la elimines.
- **Mostrar el mapa en un fragmento** oculta o muestra el mapa en una hora.

Las horas registradas mientras Ubicación estaba desactivada no tienen lugar.

## Extensiones que se conectan a un servicio {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub y Spotify necesitan tu cuenta allí. Abre la extensión y toca **Conectar**.

- Tu inicio de sesión se guarda en el llavero de tu iPhone, nunca en los servidores de Cadence. En Linear y GitHub, el inicio de sesión pasa por un servidor de Cadence, que no guarda nada. Strava y Spotify inician sesión directamente desde tu iPhone.
- Cuando abres una hora, tu iPhone consulta directamente al servicio. Lo que vuelve se te muestra y **no se guarda**.
- Solo leen: no pueden cambiar nada en tu cuenta allí.

### Strava {#strava}

Te conectas con tu propia app de Strava, que requiere una suscripción a Strava. La página de la extensión enumera los pasos; tu Client ID y tu Client Secret se quedan en tu iPhone y van solo a Strava.

**Lee:** el nombre, el deporte, la hora de inicio, el tiempo en movimiento y la distancia de tus actividades. Una hora muestra las actividades que empezaste en ella, y la vista de detalle los siete días hasta ella.

### Linear {#linear}

**Lee:** las incidencias asignadas a ti que empezaste o completaste: identificador, título, enlace y las horas en que se empezaron y se completaron.

### GitHub {#github}

Tras iniciar sesión, elige qué repositorios puede ver Cadence. Es posible que una organización tenga que aprobarlo primero.

**Lee:** tus commits (id, título, horas) y las pull requests que abriste, fusionaste o revisaste (número, título, enlace, horas), con su repositorio y su organización. Nunca pide código, aunque el permiso **Contents** de GitHub permitiría leerlo. **Ocultar nombres privados** oculta los nombres del trabajo privado.

### Spotify {#spotify}

Te conectas con el Client ID de tu propia app de Spotify, que requiere Spotify Premium. La página de la extensión enumera los pasos.

**Lee:** las canciones que escuchaste hace poco: título, artista, enlace, duración y hora. Spotify solo comparte tus últimas canciones, así que las horas más antiguas pueden no mostrar ninguna o solo algunas.

## Desactivar, eliminar y trasladar {#turning-off-deleting-and-moving}

- **Desactivar Calendario, Apple Salud o Ubicación** la detiene y conserva el historial que haya.
- **Eliminar historial de ubicación** y **Eliminar historial de Salud**, en las páginas de esas extensiones, lo eliminan. Mientras Apple Salud está activada, Cadence vuelve a leer tu historial de Salud la próxima vez que se abre; desactívala primero si quieres que desaparezca.
- **Desconectar** cierra la sesión de un servicio en este iPhone. **Desconectar y eliminar datos** también elimina los datos de tu propia app de Strava o Spotify.
- Cerrar sesión en Cadence elimina de tu iPhone estos inicios de sesión y los datos de las apps.
- **Exportar todos los datos de extensiones** guarda tu **historial de ubicación y de Salud** en un archivo protegido con una frase de contraseña que eliges tú, e **Importar datos de extensiones** lo recupera en otro iPhone. Los inicios de sesión no van en el archivo. Cadence no puede recuperar la frase de contraseña si la olvidas.

Consulta también: las [preguntas frecuentes sobre Ubicación y Salud](/es/docs/faq/location-health) y la [Política de privacidad](/es/docs/legal/privacy).
