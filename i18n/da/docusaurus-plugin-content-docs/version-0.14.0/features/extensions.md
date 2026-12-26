import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Udvidelser {#extensions}

[Åbn Udvidelser i Cadence](https://app.cadence.day/settings/extensions) ([sådan virker disse links](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Sådan virker det: åbn Udvidelser i Indstillinger, slå Kalender til og se dens begivenheder på en time">
  Slå en udvidelse til i Indstillinger, og tryk derefter på en time for at se, hvad den tilføjer.
</HowItWorksClip>

Udvidelser giver de timer, du registrerer, mere kontekst: din kalender, hvor du var, hvad din krop lavede, eller hvad du gjorde i en anden tjeneste. De kører på din iPhone, hver enkelt er valgfri, og ingen gør noget, før du slår den til eller forbinder den. **Udvidelser kræver en konto**: Uden en konto er der ingen. Fra version 0.14.0 er de en del af [Cadence Pro](../faq/cadence-pro.md); konti, der allerede fandtes, beholder dem gratis. I den gratis plan står der **Pro** på hvert kort.

## Galleriet {#the-gallery}

Åbn **Indstillinger → Udvidelser**. Hver udvidelse har sit eget kort med sin tilstand, og du kan søge i listen.

| Udvidelse | Hvad den tilføjer til en time |
| --- | --- |
| [Kalender](#calendar) | Dine kalenderbegivenheder |
| [Apple Sundhed](#apple-health) | Dine aflæsninger fra Apple Sundhed |
| [Lokation](#location) | Hvor du var, på et kort |
| [Strava](#strava) | Dine aktiviteter |
| [Linear](#linear) | Dine sager |
| [GitHub](#github) | Dine commits og pull requests |
| [Spotify](#spotify) | Den musik, du lyttede til |

Et kort kan vise:

- **Til** eller **Fra**: en udvidelse, der bruger din iPhone. Du slår den til med en kontakt.
- **Forbind**: en udvidelse, der kræver din konto hos en anden tjeneste.
- **Kræver adgang**: iOS-adgangen mangler.

Seglet markerer en udvidelse som **Certificeret af Cadence**. Før version 0.14.0 markerer mærket **Forhåndsversion** en udvidelse, der hører til Cadence Pro og stadig er gratis; det er Linear.

## Én side pr. udvidelse {#one-page-per-extension}

Tryk på et kort for at åbne dets side. Den har kontakten eller knappen **Forbind**, **Hvad den læser**, **Privatliv**, **Hvad den indsamler** og, hvor udvidelsen gemmer data, du kan eksportere eller slette, **Data**. Udvidelser med en detaljevisning har også **Eksempel**, som åbner den visning med eksempeldata, så du kan se på den, før du slår noget til.

Det, en udvidelse tilføjer, vises, når du trykker på en time. Brug **Rediger widgets** dér til at vælge, hvad der vises, og i hvilken rækkefølge ([detaljer for en time](./activity-tracking.md#details-of-an-hour)).

## Kalender {#calendar}

Slå den til, så beder iOS om adgang til dine kalendere. Cadence viser derefter begivenhederne i den time, du åbner, og en dagsorden for dagen.

- **Læser:** hver begivenheds titel, tidspunkt og kalenderfarve. Den tilføjer eller ændrer ikke begivenheder.
- **Gemmes:** ingen steder. Begivenhederne læses direkte fra din iPhone og holdes kun i hukommelsen.

## Apple Sundhed {#apple-health}

Slå den til, så spørger iOS, hvad Cadence må læse. En time viser så dine aflæsninger, og et tryk på en åbner de seneste 7 dage.

- **Læser:** puls, hvilepuls, pulsvariabilitet, skridt, gå- og løbedistance, cykeldistance, etager, træningsminutter, stå-timer, aktiv energi, søvn, træning og mindful-minutter. Den **skriver aldrig** til Apple Sundhed.
- **Gemmes:** som timetotaler kun på din iPhone, uden for iCloud og enhedens sikkerhedskopier, indtil du sletter dem. Cadence kopierer også din eksisterende historik, tilbage til din tidligste aflæsning.
- **Vælg, hvad der vises:** kontakterne under **Målinger** skjuler en aflæsning. De forhindrer ikke Cadence i at læse den; det gør du ved at ændre adgangen i appen Sundhed.

## Lokation {#location}

Slå den til, så beder iOS om adgang **Når appen er i brug**. Cadence beder aldrig om **Altid** og optager ikke i baggrunden. Når du registrerer en time, læser den din position én gang og gemmer den som timens sted. Tryk på kortet på en time for at se dagens rute og et kort i fuld skærm.

- **Læser:** din omtrentlige position, i det øjeblik du registrerer en time.
- **Gemmes:** kun på din iPhone, uden for iCloud og enhedens sikkerhedskopier, indtil du sletter den.
- **Vis kortet på en tidsblok** skjuler eller viser kortet på en time.

Timer, der blev registreret, mens Lokation var slået fra, har intet sted.

## Udvidelser, der forbinder til en tjeneste {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub og Spotify kræver din konto dér. Åbn udvidelsen, og tryk på **Forbind**.

- Din indlogning gemmes i din iPhones nøglering, aldrig på Cadences servere. For Linear og GitHub går indloggingen gennem en Cadence-server, som ikke gemmer noget. Strava og Spotify logger ind direkte fra din iPhone.
- Når du åbner en time, spørger din iPhone tjenesten direkte. Det, der kommer tilbage, vises for dig og **gemmes ikke**.
- De læser kun: De kan ikke ændre noget i din konto dér.

### Strava {#strava}

Du forbinder med din egen Strava-app, som kræver et abonnement på Strava. Udvidelsens side viser trinene; dit Client ID og din Client Secret bliver på din iPhone og sendes kun til Strava.

**Læser:** dine aktiviteters navn, sport, starttidspunkt, bevægelsestid og distance. En time viser de aktiviteter, du startede i den, og detaljevisningen de syv dage frem til den.

### Linear {#linear}

**Læser:** sager, der er tildelt dig, og som du har startet eller afsluttet: identifikator, titel, link og tidspunkterne for start og afslutning.

### GitHub {#github}

Når du har logget ind, vælger du, hvilke repositories Cadence må se. En organisation skal måske godkende det først.

**Læser:** dine commits (id, titel, tidspunkter) og de pull requests, du har åbnet, flettet eller gennemgået (nummer, titel, link, tidspunkter), med deres repository og organisation. Den beder aldrig om kode, selv om GitHubs tilladelse **Contents** ville give mulighed for at læse den. **Skjul private navne** skjuler navnene på privat arbejde.

### Spotify {#spotify}

Du forbinder med Client ID fra din egen Spotify-app, som kræver Spotify Premium. Udvidelsens side viser trinene.

**Læser:** de numre, du har afspillet for nylig: titel, kunstner, link, længde og tidspunkt. Spotify deler kun dine seneste numre, så ældre timer viser måske ingen eller kun nogle.

## Sluk, slet og flyt {#turning-off-deleting-and-moving}

- **Hvis du slår Kalender, Apple Sundhed eller Lokation fra**, stopper den, og historikken bliver liggende.
- **Slet lokationshistorik** og **Slet sundhedshistorik** på de udvidelsers sider sletter den. Mens Apple Sundhed er slået til, læser Cadence din sundhedshistorik igen, næste gang den åbner; slå den fra først, hvis du vil have den væk.
- **Afbryd** logger en tjeneste ud på denne iPhone. **Afbryd og slet data** fjerner også dine egne oplysninger om Strava- eller Spotify-appen.
- Når du logger ud af Cadence, fjernes disse indloggninger og appoplysninger fra din iPhone.
- **Eksporter alle udvidelsesdata** gemmer din **lokations- og sundhedshistorik** i en fil, der er beskyttet af en adgangssætning, du selv vælger, og **Importer udvidelsesdata** henter den tilbage på en anden iPhone. Indloggninger er ikke med i filen. Cadence kan ikke gendanne adgangssætningen, hvis du glemmer den.

Se også: [Ofte stillede spørgsmål om Lokation og Sundhed](/da/docs/faq/location-health) og [privatlivspolitikken](/da/docs/legal/privacy).
