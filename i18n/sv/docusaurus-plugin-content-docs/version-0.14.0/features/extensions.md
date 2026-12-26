import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Tillägg {#extensions}

[Öppna Tillägg i Cadence](https://app.cadence.day/settings/extensions) ([så fungerar de här länkarna](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Så fungerar det: öppna Tillägg i Inställningar, slå på Kalender och se dess händelser vid en timme">
  Slå på ett tillägg i Inställningar och tryck sedan på en timme för att se vad det lägger till.
</HowItWorksClip>

Tillägg ger de timmar du loggar mer sammanhang: din kalender, var du var, vad din kropp gjorde eller vad du gjorde i en annan tjänst. De körs på din iPhone, vart och ett är valfritt och inget gör något förrän du slår på det eller ansluter det. **Tillägg kräver ett konto**: utan konto finns inga. Från version 0.14.0 ingår de i [Cadence Pro](../faq/cadence-pro.md). Konton som redan fanns behåller dem gratis. I gratisplanen står det **Pro** på varje kort.

## Galleriet {#the-gallery}

Öppna **Inställningar → Tillägg**. Varje tillägg har ett eget kort med sitt tillstånd, och du kan söka i listan.

| Tillägg | Vad det lägger till vid en timme |
| --- | --- |
| [Kalender](#calendar) | Dina kalenderhändelser |
| [Apple Hälsa](#apple-health) | Dina avläsningar från Apple Hälsa |
| [Plats](#location) | Var du var, på en karta |
| [Strava](#strava) | Dina aktiviteter |
| [Linear](#linear) | Dina ärenden |
| [GitHub](#github) | Dina commits och pull requests |
| [Spotify](#spotify) | Musiken du spelade |

Ett kort kan visa:

- **På** eller **Av**: ett tillägg som använder din iPhone. Du slår på det med ett reglage.
- **Anslut**: ett tillägg som behöver ditt konto hos en annan tjänst.
- **Kräver behörighet**: åtkomst i iOS saknas.

Sigillet märker ett tillägg **Certifierat av Cadence**. Före version 0.14.0 märker etiketten **Förhandsversion** ett tillägg som hör till Cadence Pro men ännu är gratis. Det är Linear.

## En sida per tillägg {#one-page-per-extension}

Tryck på ett kort för att öppna dess sida. Där finns reglaget eller knappen **Anslut**, **Vad det läser**, **Integritet**, **Vad det samlar in** och, när tillägget har data som du kan exportera eller radera, **Data**. Tillägg med en detaljvy har också **Exempel**, som öppnar den vyn med exempeldata så att du kan titta innan du slår på något.

Det som ett tillägg lägger till visas när du trycker på en timme. Använd **Redigera widgetar** där för att välja vad som visas och i vilken ordning ([detaljer för en timme](./activity-tracking.md#details-of-an-hour)).

## Kalender {#calendar}

Slå på det så ber iOS om åtkomst till dina kalendrar. Cadence visar sedan händelserna för timmen du öppnar, och en agenda för den dagen.

- **Läser:** varje händelses titel, tid och kalenderfärg. Det lägger inte till eller ändrar händelser.
- **Sparas:** ingenstans. Händelserna läses direkt från din iPhone och hålls bara i minnet.

## Apple Hälsa {#apple-health}

Slå på det så frågar iOS vad Cadence får läsa. En timme visar sedan dina avläsningar, och när du trycker på en öppnas de senaste 7 dagarna.

- **Läser:** puls, vilopuls, pulsvariabilitet, steg, gångsträcka och löpsträcka, cykelsträcka, avklarade trappor, träningsminuter, ståtimmar, aktiv energi, sömn, träningspass och minuter av medveten närvaro. Det **skriver aldrig** till Apple Hälsa.
- **Sparas:** som summor per timme bara på din iPhone, utanför iCloud och enhetens säkerhetskopior, tills du raderar dem. Cadence kopierar också din befintliga historik, tillbaka till din tidigaste avläsning.
- **Välj vad som visas:** reglagen under **Mätvärden** döljer en avläsning. De hindrar inte Cadence från att läsa den. För det ändrar du åtkomsten i appen Hälsa.

## Plats {#location}

Slå på det så ber iOS om åtkomst **När appen används**. Cadence ber aldrig om **Alltid** och spelar inte in i bakgrunden. När du loggar en timme läser den din position en gång och sparar den som platsen för den timmen. Tryck på kartan vid en timme för att se dagens färd och en helskärmskarta.

- **Läser:** din ungefärliga position, i det ögonblick du loggar en timme.
- **Sparas:** bara på din iPhone, utanför iCloud och enhetens säkerhetskopior, tills du raderar den.
- **Visa kartan på ett tidsblock** döljer eller visar kartan vid en timme.

Timmar som loggades medan Plats var av har ingen plats.

## Tillägg som ansluter till en tjänst {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub och Spotify behöver ditt konto där. Öppna tillägget och tryck på **Anslut**.

- Din inloggning sparas i din iPhones nyckelring (Keychain), aldrig på Cadences servrar. För Linear och GitHub går inloggningen via en Cadence-server, som inte lagrar något. Strava och Spotify loggar in direkt från din iPhone.
- När du öppnar en timme frågar din iPhone tjänsten direkt. Det som kommer tillbaka visas för dig och **lagras inte**.
- De läser bara: de kan inte ändra något i ditt konto där.

### Strava {#strava}

Du ansluter med din egen Strava-app, vilket kräver en Strava-prenumeration. Tilläggets sida listar stegen. Ditt Client ID och din Client Secret stannar på din iPhone och går bara till Strava.

**Läser:** dina aktiviteters namn, sport, starttid, rörelsetid och sträcka. En timme visar aktiviteterna du startade under den, och detaljvyn de sju dagarna fram till den.

### Linear {#linear}

**Läser:** ärenden som är tilldelade dig och som du startade eller slutförde: identifierare, titel, länk samt tiderna då de startades och slutfördes.

### GitHub {#github}

Efter inloggningen väljer du vilka repositorier Cadence får se. En organisation kan behöva godkänna det först.

**Läser:** dina commits (id, titel, tider) och pull requests som du öppnade, sammanfogade eller granskade (nummer, titel, länk, tider), med deras repositorium och organisation. Den ber aldrig om kod, även om GitHubs behörighet **Contents** skulle tillåta att läsa den. **Dölj privata namn** döljer namnen på privat arbete.

### Spotify {#spotify}

Du ansluter med Client ID för din egen Spotify-app, vilket kräver Spotify Premium. Tilläggets sida listar stegen.

**Läser:** spåren du nyligen spelade: titel, artist, länk, längd och tid. Spotify delar bara dina senaste spår, så äldre timmar kan visa inga eller bara några.

## Stänga av, radera och flytta {#turning-off-deleting-and-moving}

- **Att stänga av Kalender, Apple Hälsa eller Plats** stoppar det och behåller eventuell historik.
- **Radera platshistoriken** och **Radera hälsohistoriken**, på de tilläggens sidor, raderar den. Så länge Apple Hälsa är på läser Cadence in din hälsohistorik igen nästa gång den öppnas. Stäng av det först om du vill bli av med den.
- **Koppla från** loggar ut en tjänst på den här iPhonen. **Koppla från och radera data** tar också bort uppgifterna om din egen Strava- eller Spotify-app.
- När du loggar ut från Cadence tas de här inloggningarna och app-uppgifterna bort från din iPhone.
- **Exportera alla tilläggsdata** sparar din **plats- och hälsohistorik** i en fil som skyddas av en lösenfras som du själv väljer, och **Importera tilläggsdata** hämtar tillbaka den på en annan iPhone. Inloggningar finns inte i filen. Cadence kan inte återskapa lösenfrasen om du glömmer den.

Se även: [Vanliga frågor om Plats och Hälsa](/sv/docs/faq/location-health) och [Integritetspolicyn](/sv/docs/legal/privacy).
