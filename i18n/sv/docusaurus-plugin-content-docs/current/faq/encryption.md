---
sidebar_position: 5
---

# Kryptering och säkerhet {#encryption--security}

[Öppna Krypteringsinställningarna i Cadence](https://app.cadence.day/settings/encryption) ([så fungerar de här länkarna](../intro.md#open-cadence))

## Är mina data krypterade? {#is-my-data-encrypted}

Delvis, och det går att säga exakt vad:

- **Aktivitetsnamn** och **anteckningstext** är **end-to-end-krypterade**: krypterade på din enhet och läsbara bara på dina länkade enheter. Vi kan inte läsa dem.
- **Allt annat är inte end-to-end-krypterat**: tiderna för de timmar du loggar, vilken aktivitet varje timme hör till, aktiviteternas färger och ikoner, poster i moduler och ögonblick (till exempel humör, eller en filmtitel och ett betyg) samt dina kontouppgifter.

All trafik till Cadence använder TLS, och vår databasleverantör krypterar lagrade data i vila.

## Vilken kryptering använder Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM för texten, där nyckeln för varje textbit paketeras för var och en av dina enheter med X25519. Äldre format från tidigare versioner läses fortfarande och uppgraderas. Mer finns i [Integritet och säkerhet](/sv/docs/features/privacy-security#how-the-encryption-works).

## Var finns mina nycklar? {#where-are-my-keys}

I din iPhones nyckelring (Keychain). Varje enhet har sin egen. Dina enheter publicerar bara sina publika nycklar till Cadence. Du kan se dem under **Inställningar → Integritet → Kryptering**.

## Hur använder jag mina data på en ny enhet? {#how-do-i-use-my-data-on-a-new-device}

Länka den:

1. Logga in på den nya enheten. Den visar **Länka den här enheten** och en QR-kod.
2. På en enhet som har dina data: **Inställningar → Kryptering → Länka ny enhet**, och skanna koden.
3. Kontrollera att båda enheterna visar samma kod och tryck sedan på **Bekräfta och länka**.

## Varför ser jag ”Kan inte dekrypteras”? {#why-do-i-see-unable-to-decrypt}

Enheten du använder har inte nyckeln som texten krypterades med, oftast för att den inte har länkats till din andra enhet än. Länka den (se ovan). Cadence skriver aldrig över den krypterade texten i det läget, så när du länkar blir den läsbar igen.

## Vad händer om jag förlorar alla mina enheter? {#what-happens-if-i-lose-all-my-devices}

Dina krypteringsnycklar finns bara på dina enheter. Om alla enheter som har dem är borta kan vi inte återskapa dina aktivitetsnamn och din anteckningstext. Allt som inte är end-to-end-krypterat finns kvar i ditt konto om Molnsynk var på.

## Kan anställda på Cadence se mina data? {#can-cadence-employees-see-my-data}

Inte dina aktivitetsnamn eller din anteckningstext. Data som inte är end-to-end-krypterade och som du har synkroniserat till ditt konto skyddas av åtkomstkontroller men går tekniskt sett att läsa på våra servrar. (Vad supporten kan se i appen beskrivs ovan.) Data som du aldrig har synkroniserat finns inte på våra servrar alls.

## Är Plats- eller Hälsodata krypterade? {#is-location-or-health-data-encrypted}

De lämnar aldrig din iPhone, så de laddas inte upp i någon form. På enheten skyddas de av iOS. Se [Plats och Hälsa](/sv/docs/faq/location-health).

## Kan supporten titta på min app? {#can-support-look-at-my-app}

Från version 0.14.0, bara om du tillåter det, under begränsad tid. Vyn är skrivskyddad och visar aldrig aktivitetsnamn, anteckningar eller det du har angett i moduler. Se [Få hjälp i appen](./troubleshooting.md#getting-help-in-the-app).

## Delas mina data med tredje part? {#is-my-data-shared-with-third-parties}

Vi säljer inte dina data och delar dem inte för reklam. Vi använder några tjänsteleverantörer för att driva Cadence (inloggning, databas, analys, diagnostik och, från version 0.14.0, prenumerationsstatus), som förtecknas i [Integritetspolicyn](/sv/docs/legal/privacy#service-providers).

## Hur rapporterar jag ett säkerhetsproblem? {#how-do-i-report-a-security-issue}

Mejla [admin@cadence.day](mailto:admin@cadence.day) med en beskrivning och stegen för att återskapa problemet. Publicera det inte offentligt.
