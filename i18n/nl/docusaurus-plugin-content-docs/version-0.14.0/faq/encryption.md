---
sidebar_position: 5
---

# Versleuteling en beveiliging {#encryption--security}

[Open Versleuteling-instellingen in Cadence](https://app.cadence.day/settings/encryption) ([hoe deze links werken](../intro.md#open-cadence))

## Zijn mijn gegevens versleuteld? {#is-my-data-encrypted}

Gedeeltelijk, en wel precies zo:

- **Activiteitnamen** en **notitietekst** zijn **end-to-end versleuteld**: op je apparaat versleuteld en alleen leesbaar op je gekoppelde apparaten. Wij kunnen ze niet lezen.
- **Al het andere is niet end-to-end versleuteld**: de tijden van de uren die je logt, bij welke activiteit elk uur hoort, kleuren en symbolen van activiteiten, items van modules en momenten (zoals stemming, of de titel en beoordeling van een film) en je accountgegevens.

Al het verkeer naar Cadence gebruikt TLS, en onze databaseprovider versleutelt opgeslagen gegevens in rust.

## Welke versleuteling gebruikt Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM voor de tekst, waarbij de sleutel van elk stuk tekst voor elk van je apparaten wordt ingepakt met X25519. Oudere formaten uit eerdere versies worden nog gelezen en bijgewerkt. Meer in [Privacy en beveiliging](/nl/docs/features/privacy-security#how-the-encryption-works).

## Waar staan mijn sleutels? {#where-are-my-keys}

In de Sleutelhanger van je iPhone. Elk apparaat heeft zijn eigen sleutels. Je apparaten publiceren alleen hun publieke sleutels naar Cadence. Je ziet ze in **Instellingen → Privacy → Versleuteling**.

## Hoe gebruik ik mijn gegevens op een nieuw apparaat? {#how-do-i-use-my-data-on-a-new-device}

Koppel het:

1. Log in op het nieuwe apparaat. Het toont **Koppel dit apparaat** en een QR-code.
2. Ga op een apparaat dat je gegevens heeft naar **Instellingen → Versleuteling → Koppel nieuw apparaat** en scan de code.
3. Controleer of beide apparaten dezelfde code tonen en tik dan op **Bevestig en koppel**.

## Waarom zie ik “Kan niet ontsleutelen”? {#why-do-i-see-unable-to-decrypt}

Het apparaat waarop je zit, heeft niet de sleutel waarmee die tekst is versleuteld, meestal omdat het nog niet aan je andere apparaat is gekoppeld. Koppel het (zie hierboven). Cadence overschrijft de versleutelde tekst in die toestand nooit, dus na het koppelen is ze weer leesbaar.

## Wat gebeurt er als ik al mijn apparaten kwijtraak? {#what-happens-if-i-lose-all-my-devices}

Je versleutelingssleutels staan alleen op je apparaten. Als elk apparaat waarop ze staan weg is, kunnen wij je activiteitnamen en notitietekst niet herstellen. Alles wat niet end-to-end versleuteld is, staat nog in je account als Cloudsynchronisatie aan stond.

## Kunnen medewerkers van Cadence mijn gegevens zien? {#can-cadence-employees-see-my-data}

Je activiteitnamen en notitietekst niet. Gegevens die niet end-to-end versleuteld zijn en die je met je account hebt gesynchroniseerd, worden beschermd door toegangscontroles maar zijn technisch leesbaar op onze servers. (Wat support in de app kan zien, staat hierboven beschreven.) Gegevens die je nooit hebt gesynchroniseerd, staan helemaal niet op onze servers.

## Zijn Locatie- of Gezondheidsgegevens versleuteld? {#is-location-or-health-data-encrypted}

Ze verlaten je iPhone nooit, dus ze worden in geen enkele vorm geüpload. Op het apparaat worden ze beschermd door iOS. Zie [Locatie en Gezondheid](/nl/docs/faq/location-health).

## Kan support in mijn app kijken? {#can-support-look-at-my-app}

Vanaf versie 0.14.0 alleen als jij dat toestaat, voor beperkte tijd. Het overzicht is alleen-lezen en toont nooit activiteitnamen, notities of wat je in modules hebt ingevoerd. Zie [Hulp krijgen in de app](./troubleshooting.md#getting-help-in-the-app).

## Worden mijn gegevens met derden gedeeld? {#is-my-data-shared-with-third-parties}

We verkopen of delen je gegevens niet voor advertenties. We gebruiken een paar dienstverleners om Cadence te laten werken (inloggen, database, analyse, diagnostiek en, vanaf versie 0.14.0, abonnementsstatus), vermeld in het [Privacybeleid](/nl/docs/legal/privacy#service-providers).

## Hoe meld ik een beveiligingsprobleem? {#how-do-i-report-a-security-issue}

Mail [admin@cadence.day](mailto:admin@cadence.day) met een beschrijving en de stappen om het te reproduceren. Plaats het alsjeblieft niet openbaar.
