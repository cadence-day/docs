---
sidebar_position: 5
---

# Kryptering og sikkerhed {#encryption--security}

[Åbn indstillingerne for Kryptering i Cadence](https://app.cadence.day/settings/encryption) ([sådan virker disse links](../intro.md#open-cadence))

## Er mine data krypteret? {#is-my-data-encrypted}

Delvist, og helt præcist:

- **Aktivitetsnavne** og **notetekst** er **end-to-end-krypteret**: krypteret på din enhed og kun læsbar på dine tilknyttede enheder. Vi kan ikke læse dem.
- **Alt andet er ikke end-to-end-krypteret**: tidspunkterne for de timer, du registrerer, hvilken aktivitet hver time hører til, aktiviteternes farver og ikoner, poster i moduler og øjeblikke (for eksempel humør eller en filmtitel og en bedømmelse) og dine kontooplysninger.

Al trafik til Cadence bruger TLS, og vores databaseudbyder krypterer lagrede data.

## Hvilken kryptering bruger Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM til teksten, hvor nøglen til hvert stykke tekst pakkes ind til hver af dine enheder med X25519. Ældre formater fra tidligere versioner læses stadig og opgraderes. Mere i [Privatliv og sikkerhed](/da/docs/features/privacy-security#how-the-encryption-works).

## Hvor er mine nøgler? {#where-are-my-keys}

I din iPhones nøglering. Hver enhed har sin egen. Dine enheder offentliggør kun deres offentlige nøgler til Cadence. Du kan se dem under **Indstillinger → Privatliv → Kryptering**.

## Hvordan bruger jeg mine data på en ny enhed? {#how-do-i-use-my-data-on-a-new-device}

Tilknyt den:

1. Log ind på den nye enhed. Den viser **Tilknyt denne enhed** og en QR-kode.
2. På en enhed, der har dine data: **Indstillinger → Kryptering → Tilknyt ny enhed**, og scan koden.
3. Tjek, at begge enheder viser den samme kode, og tryk derefter på **Bekræft og tilknyt**.

## Hvorfor ser jeg ”Kan ikke dekrypteres”? {#why-do-i-see-unable-to-decrypt}

Den enhed, du er på, har ikke den nøgle, teksten blev krypteret med, som regel fordi den endnu ikke er tilknyttet din anden enhed. Tilknyt den (se ovenfor). Cadence overskriver aldrig den krypterede tekst i den tilstand, så den bliver læsbar igen, når du har tilknyttet enheden.

## Hvad sker der, hvis jeg mister alle mine enheder? {#what-happens-if-i-lose-all-my-devices}

Dine krypteringsnøgler ligger kun på dine enheder. Hvis alle de enheder, der har dem, er væk, kan vi ikke gendanne dine aktivitetsnavne og din notetekst. Alt, hvad der ikke er end-to-end-krypteret, ligger stadig i din konto, hvis synkronisering i skyen var slået til.

## Kan Cadences medarbejdere se mine data? {#can-cadence-employees-see-my-data}

Ikke dine aktivitetsnavne eller din notetekst. Data, der ikke er end-to-end-krypteret, og som du har synkroniseret til din konto, er beskyttet af adgangskontrol, men kan teknisk læses på vores servere. (Hvad support kan se i appen, står beskrevet ovenfor.) Data, du aldrig har synkroniseret, ligger slet ikke på vores servere.

## Er data om lokation eller sundhed krypteret? {#is-location-or-health-data-encrypted}

De forlader aldrig din iPhone, så de uploades ikke i nogen form. På enheden er de beskyttet af iOS. Se [Lokation og Sundhed](/da/docs/faq/location-health).

## Kan support se min app? {#can-support-look-at-my-app}

Fra version 0.14.0 kun hvis du tillader det, i et begrænset tidsrum. Visningen er skrivebeskyttet og viser aldrig aktivitetsnavne, noter eller det, du har skrevet i moduler. Se [Hjælp i appen](./troubleshooting.md#getting-help-in-the-app).

## Bliver mine data delt med tredjeparter? {#is-my-data-shared-with-third-parties}

Vi sælger ikke dine data og deler dem ikke til reklameformål. Vi bruger nogle få tjenesteudbydere til at drive Cadence (indlogning, database, analyse, diagnostik og fra version 0.14.0 abonnementsstatus), og de er angivet i [privatlivspolitikken](/da/docs/legal/privacy#service-providers).

## Hvordan melder jeg et sikkerhedsproblem? {#how-do-i-report-a-security-issue}

Skriv til [admin@cadence.day](mailto:admin@cadence.day) med en beskrivelse og de trin, der kan gentage problemet. Lad være med at skrive det offentligt.
