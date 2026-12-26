# Privacy en beveiliging {#privacy--security}

[Open Versleuteling-instellingen in Cadence](https://app.cadence.day/settings/encryption) ([hoe deze links werken](../intro.md#open-cadence))

Hoe Cadence je gegevens opslaat en beschermt, in gewone woorden. Het [Privacybeleid](/nl/docs/legal/privacy) is de volledige, bindende versie.

## Je gegevens staan op je iPhone {#your-data-lives-on-your-iphone}

Cadence is eerst lokaal. Je activiteiten, uren, notities en trackers worden bewaard in een database op je iPhone. Ze naar je Cadence-account kopiëren is optioneel: dat is **Cloudsynchronisatie** (Instellingen → Algemeen), en die staat **standaard uit**.

Ook met Cloudsynchronisatie uit gebruiken je account, je login en je versleutelingssleutels de servers van Cadence. Zie [Cloudsynchronisatie en apparaten](/nl/docs/faq/sync-and-devices).

## Wat is versleuteld {#what-is-encrypted}

**End-to-end versleuteld** (op je apparaat versleuteld, alleen leesbaar op je apparaten):

- activiteitnamen;
- notitietekst.

**Niet end-to-end versleuteld**:

- de tijden van de uren die je logt, en bij welke activiteit elk hoort;
- kleuren en symbolen van activiteiten;
- items van modules en momenten (bijvoorbeeld stemming, of de titel en beoordeling van een film);
- je accountgegevens (naam, e-mail, profielfoto).

Als Cloudsynchronisatie aan staat, worden deze gegevens over een versleutelde verbinding (TLS) verstuurd en opgeslagen door onze databaseprovider, die ze in rust versleutelt. Alleen de end-to-end versleutelde velden zijn voor ons onleesbaar.

### Hoe de versleuteling werkt {#how-the-encryption-works}

- Elk apparaat heeft zijn eigen sleutels, bewaard in de Sleutelhanger van de iPhone.
- Tekst wordt versleuteld met **AES-256-GCM**. De sleutel voor elk stuk tekst wordt voor elk van je apparaten ingepakt met **X25519**-sleutelovereenkomst, zodat elk gekoppeld apparaat haar kan lezen.
- Je apparaten publiceren alleen hun **publieke** sleutels naar Cadence. Privésleutels worden nooit naar ons gestuurd in een vorm die wij kunnen lezen.
- Oudere formaten uit eerdere versies van de app worden nog gelezen en, waar mogelijk, bijgewerkt.

Je ziet je sleutels, de vingerafdruk van dit apparaat en hoe het werkt in **Instellingen → Privacy → Versleuteling**.

![Instellingen, Versleuteling: het onderdeel “Dit apparaat” met Koppel nieuw apparaat](/img/app/settings-encryption.webp)

### Een nieuw apparaat koppelen {#linking-a-new-device}

Een nieuw apparaat kan je versleutelde namen en notities pas lezen nadat je het hebt gekoppeld:

1. Log in op het nieuwe apparaat. Cadence toont **Koppel dit apparaat** met een QR-code.
2. Ga op een apparaat dat je gegevens al heeft naar **Instellingen → Versleuteling → Koppel nieuw apparaat** en scan de code.
3. Controleer of de code op beide apparaten overeenkomt en tik dan op **Bevestig en koppel**.

![Koppel nieuw apparaat: plak de code of scan de QR-code die op het nieuwe apparaat staat](/img/app/encryption-link-new-device.webp)

Als je het koppelen overslaat (**Ga door zonder koppelen**), kunnen versleutelde namen en notities van je andere apparaten op het nieuwe apparaat als “Kan niet ontsleutelen” verschijnen totdat je het koppelt.

## Extensies {#extensions}

Extensies zijn optioneel en vragen om een account.

**Agenda, Locatie en Apple Gezondheid** lezen gegevens op je iPhone. Wat ze lezen **blijft op je iPhone en wordt nooit geüpload**.

- **Agenda** toont de afspraken uit de agenda van je iPhone naast je uren. Cadence bewaart of wijzigt ze niet.
- **Locatie** bewaart waar je was toen je een uur logde.
- **Apple Gezondheid**: Cadence kan hartslag, hartslag in rust, hartslagvariabiliteit, stappen, loop- en hardloopafstand, fietsafstand, beklommen verdiepingen, trainingsminuten, staande uren, actieve energie, slaap, trainingen en mindfulnessminuten lezen. Jij kiest welke in het iOS-toestemmingsvenster. Cadence schrijft nooit naar Apple Gezondheid.

**Linear** verbindt je Linear-account, alleen-lezen, en toont de aan jou toegewezen issues die je in een uur startte of afrondde. Je iPhone vraagt het rechtstreeks aan Linear; het inloggen loopt via een server van Cadence, die de login niet bewaart.

**Strava, GitHub en Spotify** worden op dezelfde manier verbonden, alleen-lezen; wat je iPhone van hen krijgt, wordt aan jou getoond en niet bewaard. Zie [Extensies](/nl/docs/features/extensions) en het [Privacybeleid](/nl/docs/legal/privacy).

## Toegang voor support {#support-access}

Vanaf versie 0.14.0 kan onze support je app alleen bekijken nadat jij dat hebt toegestaan, voor beperkte tijd. Het overzicht is alleen-lezen en geredigeerd: geen activiteitnamen, notities of module-items. Je kunt ook een rapport sturen dat je eerst volledig te zien krijgt. Zie [Hulp krijgen in de app](../faq/troubleshooting.md#getting-help-in-the-app).

Het [Privacybeleid](/nl/docs/legal/privacy) bevat de details. Zie ook [Locatie en Apple Gezondheid](/nl/docs/features/extensions).

## Analyse en diagnostiek {#analytics-and-diagnostics}

- **PostHog** ontvangt anonieme gebruiksgebeurtenissen van de iPhone-app (bijvoorbeeld app geopend, scherm bekeken) met informatie over het apparaat en de appversie. Het ontvangt nooit je inhoud, naam of e-mailadres.
- **Sentry** ontvangt een rapport als de app crasht of een fout tegenkomt, waaronder een mislukte versleuteling of ontsleuteling, zonder sleutels, versleutelde gegevens of je inhoud.
- **RevenueCat** (vanaf versie 0.14.0) ontvangt je accountidentificatie en aankoopgegevens om te zien of Cadence Pro actief is.
- **Expo** ontvangt prestatiemetingen van de app, zoals de opstarttijd.

We verkopen je gegevens niet, tonen geen advertenties en volgen je niet in andere apps.

## Je instellingen {#your-controls}

- **Cloudsynchronisatie**: aan of uit, op elk moment (Instellingen → Algemeen).
- **Agenda, Locatie en Apple Gezondheid**: zet ze uit (Instellingen → Extensies). Je kunt daar ook de locatie- en gezondheidsgeschiedenis verwijderen.
- **Linear**: verbreek de verbinding (Instellingen → Extensies → Linear). Doe dit voordat je de app verwijdert, want dat alleen verwijdert de Linear-login mogelijk niet.
- **Export**: **Exporteer alle gegevens** (Instellingen → Algemeen) bewaart je activiteiten, uren, notities en trackers van je iPhone als bestand (een ZIP als je notities foto’s hebben). **Exporteer alle extensiegegevens** (Instellingen → Extensies) bewaart je locatie- en gezondheidsgeschiedenis in een bestand dat met een wachtwoordzin is beveiligd.
- **Verwijder je account**: Instellingen → Account → **Account verwijderen**. Je login wordt meteen verwijderd en de gegevens in je Cadence-account worden 7 dagen later definitief verwijderd. Dit kan niet ongedaan worden gemaakt. Gegevens op je iPhone worden verwijderd als je de app verwijdert.

## Een beveiligingsprobleem melden {#reporting-a-security-issue}

Een kwetsbaarheid gevonden? Mail dan alsjeblieft [admin@cadence.day](mailto:admin@cadence.day) in plaats van het openbaar te plaatsen, met een beschrijving en de stappen om het te reproduceren.
