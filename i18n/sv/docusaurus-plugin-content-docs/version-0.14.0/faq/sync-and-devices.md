# Molnsynk och enheter {#cloud-sync--devices}

[Öppna Allmänt-inställningarna i Cadence](https://app.cadence.day/settings/general) ([så fungerar de här länkarna](../intro.md#open-cadence))

Var dina data finns, vad Molnsynk gör och hur du använder Cadence på mer än en enhet.

## Var lagras mina data? {#where-is-my-data-stored}

På din iPhone. Cadence håller dina aktiviteter, tidsblock, anteckningar och mätare i en databas på enheten, så att appen fungerar utan anslutning och inget behöver laddas upp.

Att kopiera de data till ditt Cadence-konto är valfritt. Det är vad **Molnsynk** gör.

## Vad är Molnsynk? {#what-is-cloud-sync}

**Molnsynk** kopierar dina aktiviteter, anteckningar, mätare och tidsblock till ditt Cadence-konto och håller dem uppdaterade. Du hittar den under **Inställningar → Allmänt → Molnsynk**.

![Inställningar, Allmänt: avsnittet Molnsynk med reglaget ”Synkronisera till molnet”](/img/app/settings-general-cloud-sync.webp)

Den är **avstängd som standard**.

## Vad händer när Molnsynk är av? {#what-happens-when-cloud-sync-is-off}

Det här är ”lokalt läge”:

- Dina aktiviteter, anteckningar, mätare och tidsblock **stannar på din iPhone**. De laddas inte upp.
- Ditt **konto, din inloggning och dina krypteringsnycklar använder fortfarande Cadences servrar**. Du behöver fortfarande ett konto och en anslutning för att logga in.
- Vissa insikter som beräknas på servern kräver att Molnsynk är på.
- Om du förlorar din iPhone kan vi inte återställa data som bara finns på den. Din iPhones egen säkerhetskopia (till exempel iCloud-säkerhetskopiering) innehåller dem fortfarande.

## Vad händer när jag slår på Molnsynk? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence ber dig bekräfta.
2. Allt du registrerade medan synken var av **laddas upp** till ditt konto.
3. Ditt kontos befintliga historik **kopieras till din iPhone**.
4. Skärmen **Synkroniserar dina data** visar förloppet, steg för steg. Du kan trycka på **Fortsätt i bakgrunden** och fortsätta använda appen.

Därefter laddas nya ändringar upp i bakgrunden. Ingenting raderas, och krypterad text (aktivitetsnamn och anteckningar) förblir krypterad precis som förut.

Om du är offline väntar synken och fortsätter av sig själv när du är online igen. Om något misslyckas är dina data säkra på din iPhone, och Inställningar visar hur många objekt som fortfarande väntar, med en knapp **Synkronisera igen**.

## Vad händer när jag stänger av Molnsynk igen? {#what-happens-when-i-turn-cloud-sync-off-again}

Synkroniseringen upphör. **Ingenting raderas**: din iPhone behåller allt, och det som redan laddats upp finns kvar i ditt konto. Nya ändringar stannar på din iPhone tills du slår på synken igen.

## Varför slogs Molnsynk på av sig själv? {#why-did-cloud-sync-turn-itself-on}

För att du loggade in i **Cadence-webbappen** med samma konto. Webbappen visar bara det som finns i ditt Cadence-konto, så Cadence slår på Molnsynk och berättar det med meddelandet ”Molnsynken är nu på”.

Du kan stänga av den igen under **Inställningar → Allmänt**. Webbappen slutar då visa nya data från din iPhone.

## Kan jag använda Cadence på flera enheter? {#can-i-use-cadence-on-several-devices}

Ja, med Molnsynk på och samma konto på varje enhet. Två saker att veta:

- **Länka varje ny enhet först.** Aktivitetsnamn och anteckningar krypteras med nycklar som finns på dina enheter. En ny enhet kan läsa dem först när du har länkat den till en enhet som redan har nycklarna, genom att skanna en QR-kod. Se [Kryptering och säkerhet](/sv/docs/faq/encryption).
- **Synk mellan flera enheter är fortfarande under arbete.** Förlita dig inte på att den håller flera enheter helt i takt än. Om du ändrar samma timme eller anteckning på två enheter kan en av ändringarna utebli på den andra.

Plats- och hälsohistorik synkroniseras aldrig. De stannar på den iPhone som registrerade dem. För att flytta dem till en ny iPhone använder du **Inställningar → Tillägg → Exportera data** och **Importera data**.

## Fungerar Cadence offline? {#does-cadence-work-offline}

Ja. Allt du loggar sparas först på din iPhone. Med Molnsynk på laddas ändringarna upp när du är online igen.

## Hur raderar jag mina data? {#how-do-i-delete-my-data}

- **En post**: radera den i appen.
- **Plats- eller hälsohistorik**: **Inställningar → Tillägg → Radera platshistoriken** eller **Radera hälsohistoriken**.
- **Ditt konto**: **Inställningar → Konto → Ta bort konto**. Det här säger inte upp en prenumeration på [Cadence Pro](./cadence-pro.md). Din inloggning tas bort direkt, och data i ditt Cadence-konto raderas permanent 7 dagar senare. Det går inte att ångra.
- **Data på din iPhone**: radera appen. Att radera kontot raderar inte kopian på enheten.

Detaljer finns i [Integritetspolicyn](/sv/docs/legal/privacy).
