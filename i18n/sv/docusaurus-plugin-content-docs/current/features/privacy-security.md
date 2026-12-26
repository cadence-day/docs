# Integritet och säkerhet {#privacy--security}

[Öppna Krypteringsinställningarna i Cadence](https://app.cadence.day/settings/encryption) ([så fungerar de här länkarna](../intro.md#open-cadence))

Hur Cadence lagrar och skyddar dina data, med enkla ord. [Integritetspolicyn](/sv/docs/legal/privacy) är den fullständiga, bindande versionen.

## Dina data finns på din iPhone {#your-data-lives-on-your-iphone}

Cadence är lokalt först. Dina aktiviteter, timmar, anteckningar och mätare sparas i en databas på din iPhone. Att kopiera dem till ditt Cadence-konto är valfritt: det är **Molnsynk** (Inställningar → Allmänt), och den är **avstängd som standard**.

Även med Molnsynk av använder ditt konto, din inloggning och dina krypteringsnycklar Cadences servrar. Se [Molnsynk och enheter](/sv/docs/faq/sync-and-devices).

## Vad som är krypterat {#what-is-encrypted}

**End-to-end-krypterat** (krypterat på din enhet, läsbart bara på dina enheter):

- aktivitetsnamn;
- anteckningstext.

**Inte end-to-end-krypterat**:

- tiderna för de timmar du loggar, och vilken aktivitet var och en hör till;
- aktiviteternas färger och ikoner;
- poster i moduler och ögonblick (till exempel humör, eller en filmtitel och ett betyg);
- dina kontouppgifter (namn, e-post, profilfoto).

När Molnsynk är på skickas de här data över en krypterad anslutning (TLS) och lagras av vår databasleverantör, som krypterar dem i vila. Bara de end-to-end-krypterade fälten är oläsliga för oss.

### Så fungerar krypteringen {#how-the-encryption-works}

- Varje enhet har sina egna nycklar, som förvaras i iPhonens nyckelring (Keychain).
- Text krypteras med **AES-256-GCM**. Nyckeln för varje textbit paketeras för var och en av dina enheter med nyckelutbytet **X25519**, så att varje länkad enhet kan läsa den.
- Dina enheter publicerar bara sina **publika** nycklar till Cadence. Privata nycklar skickas aldrig till oss i en form vi kan läsa.
- Äldre format från tidigare versioner av appen läses fortfarande, och uppgraderas när det går.

Du kan se dina nycklar, den här enhetens fingeravtryck och hur det fungerar under **Inställningar → Integritet → Kryptering**.

![Inställningar, Kryptering: avsnittet ”Den här enheten” med Länka ny enhet](/img/app/settings-encryption.webp)

### Länka en ny enhet {#linking-a-new-device}

En ny enhet kan inte läsa dina krypterade namn och anteckningar förrän du länkar den:

1. Logga in på den nya enheten. Cadence visar **Länka den här enheten** med en QR-kod.
2. På en enhet som redan har dina data går du till **Inställningar → Kryptering → Länka ny enhet** och skannar koden.
3. Kontrollera att koden som visas på båda enheterna stämmer och tryck sedan på **Bekräfta och länka**.

![Länka ny enhet: klistra in koden eller skanna QR-koden som visas på den nya enheten](/img/app/encryption-link-new-device.webp)

Om du hoppar över länkningen (**Fortsätt utan att länka**) kan krypterade namn och anteckningar från dina andra enheter visas som ”Kan inte dekrypteras” på den nya enheten tills du länkar den.

## Tillägg {#extensions}

Tillägg är valfria och kräver ett konto.

**Kalender, Plats och Apple Hälsa** läser data på din iPhone. Det de läser **stannar på din iPhone och laddas aldrig upp**.

- **Kalender** visar händelserna i din iPhones kalender bredvid dina timmar. Cadence sparar eller ändrar dem inte.
- **Plats** sparar var du var när du loggar en timme.
- **Apple Hälsa**: Cadence kan läsa puls, vilopuls, pulsvariabilitet, steg, gångsträcka och löpsträcka, cykelsträcka, avklarade trappor, träningsminuter, ståtimmar, aktiv energi, sömn, träningspass och minuter av medveten närvaro. Du väljer vilka i iOS behörighetsfönster. Den skriver aldrig till Apple Hälsa.

**Linear** ansluter ditt Linear-konto, skrivskyddat, och visar de ärenden som är tilldelade dig och som du startade eller slutförde under en timme. Din iPhone frågar Linear direkt. Inloggningen går via en Cadence-server, som inte lagrar inloggningen.

**Strava, GitHub och Spotify** ansluts på samma sätt, skrivskyddat. Det din iPhone får från dem visas för dig och lagras inte. Se [Tillägg](/sv/docs/features/extensions) och [Integritetspolicyn](/sv/docs/legal/privacy).

## Supportåtkomst {#support-access}

Från version 0.14.0 kan vår support se din app först efter att du har tillåtit det, under begränsad tid. Vyn är skrivskyddad och redigerad: inga aktivitetsnamn, anteckningar eller modulposter. Du kan också skicka en rapport som du först ser i sin helhet. Se [Få hjälp i appen](../faq/troubleshooting.md#getting-help-in-the-app).

[Integritetspolicyn](/sv/docs/legal/privacy) har detaljerna. Se även [Plats och Apple Hälsa](/sv/docs/features/extensions).

## Analys och diagnostik {#analytics-and-diagnostics}

- **PostHog** tar emot anonyma användningshändelser från iPhone-appen (till exempel att appen öppnades eller en skärm visades) med uppgifter om enhet och appversion. Den får aldrig ditt innehåll, ditt namn eller din e-postadress.
- **Sentry** tar emot en rapport när appen kraschar eller stöter på ett fel, även ett fel vid kryptering eller dekryptering, utan nycklar, krypterade data eller ditt innehåll.
- **RevenueCat** (från version 0.14.0) tar emot din kontoidentifierare och din köpinformation för att avgöra om Cadence Pro är aktivt.
- **Expo** tar emot mätningar av appens prestanda, till exempel starttid.

Vi säljer inte dina data, visar inga annonser och spårar dig inte över andra appar.

## Dina val {#your-controls}

- **Molnsynk**: på eller av, när som helst (Inställningar → Allmänt).
- **Kalender, Plats och Apple Hälsa**: stäng av dem (Inställningar → Tillägg). Du kan också radera plats- och hälsohistorik där.
- **Linear**: koppla från det (Inställningar → Tillägg → Linear). Gör det innan du raderar appen, eftersom det i sig kanske inte tar bort inloggningen till Linear.
- **Export**: **Exportera alla data** (Inställningar → Allmänt) sparar dina aktiviteter, timmar, anteckningar och mätare från din iPhone som en fil (en ZIP-fil om dina anteckningar har bilder). **Exportera alla tilläggsdata** (Inställningar → Tillägg) sparar din plats- och hälsohistorik i en fil som skyddas av en lösenfras.
- **Ta bort ditt konto**: Inställningar → Konto → **Ta bort konto**. Din inloggning tas bort direkt och data i ditt Cadence-konto raderas permanent 7 dagar senare. Det går inte att ångra. Data på din iPhone tas bort när du raderar appen.

## Rapportera ett säkerhetsproblem {#reporting-a-security-issue}

Har du hittat en sårbarhet? Mejla [admin@cadence.day](mailto:admin@cadence.day) i stället för att publicera den offentligt, med en beskrivning och stegen för att återskapa den.
