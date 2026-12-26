import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Extensies {#extensions}

[Open Extensies in Cadence](https://app.cadence.day/settings/extensions) ([hoe deze links werken](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Zo werkt het: Extensies openen in Instellingen, Agenda aanzetten en de afspraken bij een uur zien">
  Zet een extensie aan in Instellingen en tik dan op een uur om te zien wat ze toevoegt.
</HowItWorksClip>

Extensies voegen context toe aan de uren die je logt: je agenda, waar je was, wat je lichaam deed, of wat je in een andere dienst deed. Ze draaien op je iPhone, elke extensie is optioneel en geen enkele doet iets totdat je haar aanzet of verbindt. **Extensies vragen om een account**: zonder account zijn er geen. Vanaf versie 0.14.0 maken ze deel uit van [Cadence Pro](../faq/cadence-pro.md); accounts die al bestonden houden ze gratis. In het gratis abonnement staat op elke kaart **Pro**.

## De galerij {#the-gallery}

Open **Instellingen → Extensies**. Elke extensie heeft een eigen kaart met haar status, en je kunt in de lijst zoeken.

| Extensie | Wat ze aan een uur toevoegt |
| --- | --- |
| [Agenda](#calendar) | Je agenda-afspraken |
| [Apple Gezondheid](#apple-health) | Je metingen uit Apple Gezondheid |
| [Locatie](#location) | Waar je was, op een kaart |
| [Strava](#strava) | Je activiteiten |
| [Linear](#linear) | Je issues |
| [GitHub](#github) | Je commits en pull requests |
| [Spotify](#spotify) | De muziek die je afspeelde |

Een kaart kan het volgende tonen:

- **Aan** of **Uit**: een extensie die je iPhone gebruikt. Je zet haar aan met een schakelaar.
- **Verbind**: een extensie die je account bij een andere dienst nodig heeft.
- **Toestemming nodig**: toegang in iOS ontbreekt.

Het zegel markeert een extensie als **Gecertificeerd door Cadence**. Vóór versie 0.14.0 markeert een label **Voorproefje** een extensie die bij Cadence Pro hoort en nog gratis is; dat is Linear.

## Eén pagina per extensie {#one-page-per-extension}

Tik op een kaart om haar pagina te openen. Die heeft de schakelaar of de knop **Verbind**, **Wat ze leest**, **Privacy**, **Wat ze verzamelt** en, waar de extensie gegevens bewaart die je kunt exporteren of verwijderen, **Gegevens**. Extensies met een detailweergave bieden ook **Voorbeeld**, dat die weergave met voorbeeldgegevens opent, zodat je kunt kijken voordat je iets aanzet.

Wat een extensie toevoegt, verschijnt als je op een uur tikt. Gebruik daar **Wijzig widgets** om te kiezen wat er staat en in welke volgorde ([details van een uur](./activity-tracking.md#details-of-an-hour)).

## Agenda {#calendar}

Zet haar aan en iOS vraagt om toegang tot je agenda’s. Cadence toont dan de afspraken van het uur dat je opent, en een agenda van die dag.

- **Leest:** de titel, tijd en agendakleur van elke afspraak. Ze voegt geen afspraken toe en wijzigt ze niet.
- **Bewaard:** nergens. Afspraken worden live van je iPhone gelezen en alleen in het geheugen gehouden.

## Apple Gezondheid {#apple-health}

Zet haar aan en iOS vraagt wat Cadence mag lezen. Een uur toont dan je metingen, en als je op een meting tikt, zie je de laatste 7 dagen.

- **Leest:** hartslag, hartslag in rust, hartslagvariabiliteit, stappen, gelopen en gerende afstand, gefietste afstand, beklommen verdiepingen, trainingsminuten, staande uren, actieve energie, slaap, trainingen en mindfulnessminuten. Ze **schrijft nooit** naar Apple Gezondheid.
- **Bewaard:** als totalen per uur, alleen op je iPhone, buiten iCloud en apparaatback-ups, totdat je ze verwijdert. Cadence kopieert ook je bestaande geschiedenis, terug tot je vroegste meting.
- **Kies wat je ziet:** de schakelaars bij **Meetwaarden** verbergen een meting. Ze laten Cadence haar niet ophouden te lezen; verander daarvoor de toegang in de app Gezondheid.

## Locatie {#location}

Zet haar aan en iOS vraagt om toegang **Tijdens gebruik van de app**. Cadence vraagt nooit om **Altijd** en neemt niet op de achtergrond op. Als je een uur logt, leest het je positie één keer en bewaart die als de plaats van dat uur. Tik op de kaart bij een uur voor de route van die dag en een kaart op volledig scherm.

- **Leest:** je positie bij benadering, op het moment dat je een uur logt.
- **Bewaard:** alleen op je iPhone, buiten iCloud en apparaatback-ups, totdat je haar verwijdert.
- **Toon de kaart bij een tijdblok** verbergt of toont de kaart bij een uur.

Uren die je logde terwijl Locatie uit stond, hebben geen plaats.

## Extensies die verbinden met een dienst {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub en Spotify hebben je account daar nodig. Open de extensie en tik op **Verbind**.

- Je login wordt bewaard in de Sleutelhanger van je iPhone, nooit op de servers van Cadence. Bij Linear en GitHub loopt het inloggen via een server van Cadence, die niets bewaart. Strava en Spotify loggen rechtstreeks vanaf je iPhone in.
- Als je een uur opent, vraagt je iPhone het rechtstreeks aan de dienst. Wat terugkomt, wordt aan jou getoond en **niet bewaard**.
- Ze lezen alleen: ze kunnen niets wijzigen in je account daar.

### Strava {#strava}

Je verbindt met je eigen Strava-app, waarvoor je een Strava-abonnement nodig hebt. De pagina van de extensie noemt de stappen; je Client ID en Client Secret blijven op je iPhone en gaan alleen naar Strava.

**Leest:** de naam, sport, starttijd, bewegingstijd en afstand van je activiteiten. Een uur toont de activiteiten die je erin begon, en de detailweergave de zeven dagen tot dat uur.

### Linear {#linear}

**Leest:** aan jou toegewezen issues die je hebt gestart of afgerond: de identificatiecode, titel, link en de tijden waarop ze zijn gestart en afgerond.

### GitHub {#github}

Kies na het inloggen welke repositories Cadence mag zien. Een organisatie moet het misschien eerst goedkeuren.

**Leest:** je commits (id, titel, tijden) en pull requests die je opende, samenvoegde of reviewde (nummer, titel, link, tijden), met hun repository en organisatie. Ze vraagt nooit om code, hoewel de toestemming **Contents** van GitHub dat wel zou toestaan. **Verberg privénamen** verbergt de namen van privéwerk.

### Spotify {#spotify}

Je verbindt met de Client ID van je eigen Spotify-app, waarvoor je Spotify Premium nodig hebt. De pagina van de extensie noemt de stappen.

**Leest:** de nummers die je onlangs afspeelde: titel, artiest, link, lengte en tijd. Spotify deelt alleen je laatste nummers, dus oudere uren tonen er misschien geen of maar een paar.

## Uitzetten, verwijderen en verplaatsen {#turning-off-deleting-and-moving}

- **Agenda, Apple Gezondheid of Locatie uitzetten** stopt haar en houdt de geschiedenis.
- **Verwijder locatiegeschiedenis** en **Verwijder gezondheidsgeschiedenis**, op de pagina’s van die extensies, verwijderen haar. Zolang Apple Gezondheid aan staat, leest Cadence je Gezondheid-geschiedenis de volgende keer dat het opent opnieuw; zet haar eerst uit als je haar weg wilt hebben.
- **Verbreek verbinding** logt een dienst uit op deze iPhone. **Verbreek en verwijder gegevens** verwijdert ook de gegevens van je eigen Strava- of Spotify-app.
- Uitloggen bij Cadence verwijdert deze logins en appgegevens van je iPhone.
- **Exporteer alle extensiegegevens** bewaart je **locatie- en gezondheidsgeschiedenis** in een bestand dat is beveiligd met een wachtwoordzin die je zelf kiest, en **Importeer extensiegegevens** haalt haar terug op een andere iPhone. Logins zitten niet in het bestand. Cadence kan de wachtwoordzin niet herstellen als je die vergeet.

Zie ook: [FAQ over Locatie en Gezondheid](/nl/docs/faq/location-health) en het [Privacybeleid](/nl/docs/legal/privacy).
