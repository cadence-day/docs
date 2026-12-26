# Cloudsynchronisatie en apparaten {#cloud-sync--devices}

[Open Algemene instellingen in Cadence](https://app.cadence.day/settings/general) ([hoe deze links werken](../intro.md#open-cadence))

Waar je gegevens staan, wat Cloudsynchronisatie doet en hoe je Cadence op meer dan één apparaat gebruikt.

## Waar worden mijn gegevens opgeslagen? {#where-is-my-data-stored}

Op je iPhone. Cadence bewaart je activiteiten, tijdblokken, notities en trackers in een database op het apparaat, zodat de app werkt zonder verbinding en er niets hoeft te worden geüpload.

Die gegevens naar je Cadence-account kopiëren is optioneel. Dat is wat **Cloudsynchronisatie** doet.

## Wat is Cloudsynchronisatie? {#what-is-cloud-sync}

**Cloudsynchronisatie** kopieert je activiteiten, notities, trackers en tijdblokken naar je Cadence-account en houdt ze actueel. Je vindt het onder **Instellingen → Algemeen → Cloudsynchronisatie**.

![Instellingen, Algemeen: het onderdeel Cloudsynchronisatie met de schakelaar “Synchroniseer met de cloud”](/img/app/settings-general-cloud-sync.webp)

Het staat **standaard uit**.

## Wat gebeurt er als Cloudsynchronisatie uit staat? {#what-happens-when-cloud-sync-is-off}

Dit is de “lokale modus”:

- Je activiteiten, notities, trackers en tijdblokken **blijven op je iPhone**. Ze worden niet geüpload.
- Je **account, je login en je versleutelingssleutels gebruiken nog steeds de servers van Cadence**. Om in te loggen heb je nog steeds een account en een verbinding nodig.
- Sommige inzichten die op de server worden berekend, vereisen dat Cloudsynchronisatie aan staat.
- Als je je iPhone kwijtraakt, kunnen wij gegevens die alleen daarop staan niet herstellen. De eigen back-up van je iPhone (bijvoorbeeld iCloud-back-up) bevat ze nog wel.

## Wat gebeurt er als ik Cloudsynchronisatie aanzet? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence vraagt je het te bevestigen.
2. Alles wat je vastlegde terwijl synchronisatie uit stond, wordt naar je account **geüpload**.
3. De bestaande geschiedenis van je account wordt **naar je iPhone gekopieerd**.
4. Een scherm **Je gegevens synchroniseren** toont de voortgang, stap voor stap. Je kunt op **Ga door op de achtergrond** tikken en de app blijven gebruiken.

Daarna worden nieuwe wijzigingen op de achtergrond geüpload. Er wordt niets verwijderd, en versleutelde tekst (activiteitnamen en notities) blijft precies zo versleuteld als voorheen.

Als je offline bent, wacht het synchroniseren en gaat het vanzelf verder zodra je weer online bent. Als er iets misgaat, staan je gegevens veilig op je iPhone en toont Instellingen hoeveel onderdelen nog wachten, met een knop **Synchroniseer opnieuw**.

## Wat gebeurt er als ik Cloudsynchronisatie weer uitzet? {#what-happens-when-i-turn-cloud-sync-off-again}

De synchronisatie stopt. **Er wordt niets verwijderd**: je iPhone houdt alles, en wat al was geüpload blijft in je account staan. Nieuwe wijzigingen blijven op je iPhone totdat je synchronisatie weer aanzet.

## Waarom is Cloudsynchronisatie vanzelf aangegaan? {#why-did-cloud-sync-turn-itself-on}

Omdat je met hetzelfde account bent ingelogd in de **Cadence-webapp**. De webapp toont alleen wat in je Cadence-account staat, dus Cadence zet Cloudsynchronisatie aan en laat het je weten met de melding “Cloudsynchronisatie staat nu aan”.

Je kunt het weer uitzetten in **Instellingen → Algemeen**. De webapp toont dan geen nieuwe gegevens meer van je iPhone.

## Kan ik Cadence op meerdere apparaten gebruiken? {#can-i-use-cadence-on-several-devices}

Ja, met Cloudsynchronisatie aan en hetzelfde account op elk apparaat. Twee dingen om te weten:

- **Koppel eerst elk nieuw apparaat.** Activiteitnamen en notities zijn versleuteld met sleutels die op je apparaten staan. Een nieuw apparaat kan ze pas lezen nadat je het hebt gekoppeld aan een apparaat dat de sleutels al heeft, door een QR-code te scannen. Zie [Versleuteling en beveiliging](/nl/docs/faq/encryption).
- **Synchronisatie tussen meerdere apparaten wordt nog afgemaakt.** Reken er nog niet op dat meerdere apparaten daarmee volledig gelijk blijven lopen. Als je hetzelfde uur of dezelfde notitie op twee apparaten bewerkt, kan het zijn dat een van de wijzigingen niet op het andere apparaat verschijnt.

De geschiedenis van Locatie en Gezondheid wordt nooit gesynchroniseerd. Ze blijft op de iPhone die haar heeft vastgelegd. Om haar naar een nieuwe iPhone te verplaatsen gebruik je **Instellingen → Extensies → Exporteer gegevens** en **Importeer gegevens**.

## Werkt Cadence offline? {#does-cadence-work-offline}

Ja. Alles wat je logt wordt eerst op je iPhone bewaard. Met Cloudsynchronisatie aan worden wijzigingen geüpload zodra je weer online bent.

## Hoe verwijder ik mijn gegevens? {#how-do-i-delete-my-data}

- **Eén item**: verwijder het in de app.
- **Locatie- of gezondheidsgeschiedenis**: **Instellingen → Extensies → Verwijder locatiegeschiedenis** of **Verwijder gezondheidsgeschiedenis**.
- **Je account**: **Instellingen → Account → Account verwijderen**. Dit zegt een abonnement op [Cadence Pro](./cadence-pro.md) niet op. Je login wordt meteen verwijderd en de gegevens in je Cadence-account worden 7 dagen later definitief verwijderd. Dit kan niet ongedaan worden gemaakt.
- **Gegevens op je iPhone**: verwijder de app. Het verwijderen van je account wist de kopie op het apparaat niet.

Details staan in het [Privacybeleid](/nl/docs/legal/privacy).
