# Cadence gebruiken zonder account {#using-cadence-without-an-account}

Op iPhone kun je Cadence gebruiken zonder je aan te melden. Tik op het eerste scherm op **Probeer Cadence zonder account**. Alles wat je logt blijft op je iPhone. Je kunt later in Instellingen een account maken als je je gegevens op andere apparaten wilt.

De gastmodus bestaat alleen op iPhone. De webapp vraagt nog steeds om een account.

## Wat een gast kan {#what-a-guest-can-do}

- Uren loggen, notities toevoegen en ze zien in de **Kalender**.
- Bij het instellen een startset activiteiten kiezen, en daarna je eigen activiteiten toevoegen, hernoemen en verwijderen.

Een gast heeft de tabbladen **Loggen**, **Kalender** en **Instellingen**, plus een tabblad **Analyse** dat alleen een vergrendeld voorbeeld toont.

## Gratis limieten {#free-limits}

Vanaf versie 0.14.0 gelden de [limieten van het gratis abonnement](../faq/cadence-pro.md) ook voor gasten: maximaal 9 actieve activiteiten, de huidige maand en de 6 maanden daarvoor aan geschiedenis, en geen extensies. Om je op Cadence Pro te abonneren maak je eerst een account.

## Wat een gast niet heeft {#what-a-guest-doesnt-have}

- **Geen synchronisatie.** Er wordt niets naar een server gekopieerd en niets bereikt de webapp of andere apparaten.
- **Geen export.** De export in Instellingen is voor accounts.
- **Geen extensies.** Locatie en Apple Gezondheid staan voor gasten uit.
- **Geen modules of momenten.**
- **Geen grafieken in Analyse en geen tabblad Profiel.**
- **Geen herstel.** Je gegevens bestaan alleen op deze iPhone. Als je de telefoon kwijtraakt of vervangt, of de app verwijdert, kunnen ze niet worden teruggehaald. Cadence kan ze niet voor je herstellen, omdat het er nooit een kopie van had.

## Waar je gegevens staan {#where-your-data-is}

Je activiteiten, uren, notities, modules en momenten staan in een database op je iPhone. Activiteitnamen en notitietekst worden versleuteld voordat ze worden bewaard, met een sleutel die op je iPhone blijft. Net als andere appgegevens kan de database deel uitmaken van de eigen back-ups van je iPhone (bijvoorbeeld iCloud-back-up, als je die gebruikt). Of de sleutel terugkomt als je een back-up op een nieuwe iPhone herstelt, hebben we niet bevestigd, dus reken er niet op.

Een gast logt niet in, dus Cadence doet geen inlog- of accountverzoek. De app doet wel één soort verzoek: ze downloadt de openbare lijst met soorten modules en momenten, en activiteitvoorbeelden. Dat verzoek bevat geen account en geen van je gegevens. Het bereikt wel onze servers, dus, zoals elk verzoek, laat het je IP-adres aan hen zien.

## Verwijder je gegevens {#delete-your-data}

**Instellingen → Verwijder gegevens op deze iPhone** verwijdert je activiteiten, uren, notities, modules en momenten van deze iPhone. Je wordt gevraagd het te bevestigen, en het kan niet ongedaan worden gemaakt. Je versleutelingssleutel blijft op de iPhone.

## Later een account maken {#create-an-account-later}

**Instellingen → Maak account** opent eerst een korte uitleg. Als je doorgaat, meld je je aan, waarna Cadence je gegevens opnieuw versleutelt voor je nieuwe account en ze naar het account kopieert, zodat je ze op het web en op andere apparaten kunt openen. Er wordt niets op de iPhone verwijderd. Als het uploaden wordt onderbroken, blijven je gegevens op de iPhone staan en biedt Instellingen **Rond het instellen van synchronisatie af** aan, zodat je het opnieuw kunt proberen.

Als je inlogt op een account dat al gegevens heeft:

- Cadence vraagt je eerst **deze iPhone te koppelen** aan de versleuteling van het account. Er wordt niets verplaatst totdat je dat doet.
- Cadence overschrijft nooit wat het account al heeft. Waar een uur op je iPhone overlapt met een uur in het account, blijven beide versies bewaard als synchronisatieconflict en kies jij. Als items op een manier overlappen die Cadence niet kan oplossen, wordt er niets verplaatst en meldt Cadence dat.

Voor de details van wat Cadence verzamelt en deelt, zie [Privacy en beveiliging](./privacy-security.md) en het [Privacybeleid](../legal/privacy.md).
