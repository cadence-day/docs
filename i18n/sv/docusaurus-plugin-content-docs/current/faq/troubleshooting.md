# Felsökning {#troubleshooting}

## Mina data finns inte på min andra enhet {#my-data-isnt-on-my-other-device}

Kontrollera tre saker:

1. **Molnsynk** är på, på båda enheterna (Inställningar → Allmänt). När den är av stannar data på den iPhone där de registrerades.
2. Båda enheterna är inloggade på **samma konto**.
3. Den nya enheten är **länkad**, så att den kan läsa aktivitetsnamn och anteckningar (Inställningar → Kryptering → Länka ny enhet).

Synk mellan flera enheter är fortfarande under arbete, så en ändring som görs på två enheter samtidigt kanske inte syns på båda. Se [Molnsynk och enheter](/sv/docs/faq/sync-and-devices).

## Synkroniseringen kunde inte slutföras {#sync-could-not-finish}

Inställningar → Allmänt visar hur många objekt som fortfarande väntar. Kontrollera anslutningen och tryck på **Synkronisera igen**. Under tiden är dina data säkra på din iPhone.

## Jag ser ”Kan inte dekrypteras” {#i-see-unable-to-decrypt}

Den här enheten har inte nyckeln som texten krypterades med. Länka den till en enhet som har dina data. Se [Kryptering och säkerhet](/sv/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## Jag kan inte logga in {#i-cant-sign-in}

- Använd samma metod som när du registrerade dig (Apple, Google eller e-post).
- Med e-post ber du om en kod och anger koden vi mejlar dig.
- Kontrollera anslutningen: inloggning kräver alltid en.

## Kartan eller hälsoavläsningarna är tomma {#the-map-or-health-readings-are-empty}

- Kontrollera att **Plats** eller **Hälsa** är på under Inställningar → Tillägg.
- Platsen sparas bara för timmar du loggar medan den är på och tillåten.
- För Hälsa kontrollerar du **Hälsa → Delning → Appar → Cadence**.

Se [Plats och Hälsa](/sv/docs/faq/location-health).

## Tiderna ser fel ut {#times-look-wrong}

Kontrollera **Inställningar → Allmänt → Tidsvisning** och **Veckan börjar**.

## Jag kan inte radera mitt konto {#i-cant-delete-my-account}

Radera det under **Inställningar → Konto → Ta bort konto**, med en anslutning. Om det misslyckas mejlar du [admin@cadence.day](mailto:admin@cadence.day).

## Exporten innehåller inte allt {#export-doesnt-contain-everything}

**Exportera alla data** (Inställningar → Allmänt) exporterar det som finns på den här iPhonen. Med Molnsynk på kan historik som fortfarande laddas ned saknas: filen anger vilka tabeller som är ofullständiga. Plats- och hälsohistorik exporteras separat från **Inställningar → Tillägg → Exportera alla tilläggsdata**.

## Få hjälp i appen {#getting-help-in-the-app}

Från version 0.14.0 har inloggade användare **Inställningar → Hjälp** med två alternativ. Båda är upp till dig.

**Skicka en rapport.** Tryck på **Förbered en rapport**. Du ser hela rapporten innan du trycker på **Skicka till supporten**: uppgifter om appen och systemet, tillståndet för Molnsynk, om varje aktivitetsnamn var synligt (aldrig själva namnet) och senaste felmeddelanden. Läs felmeddelandena innan du skickar. Du får en rapportkod att ge till supporten. Rapporten raderas efter 30 dagar.

**Supportåtkomst.** Om du ber om hjälp kan supporten be om att få se din app. Förfrågan visas i appen, och ingenting visas om du inte trycker på **Tillåt i 1 timme**. Du kan förlänga till 4 eller 24 timmar, eller trycka på **Stoppa nu**, under **Inställningar → Hjälp → Supportåtkomst**. Vyn är skrivskyddad och redigerad: supporten ser dina aktiviteters färger och ikoner, de tider du loggade de senaste 14 dagarna och tekniska uppgifter som synkstatus. De kan inte se aktivitetsnamn, anteckningar eller det du har angett i moduler, och de kan inte ändra något. [Integritetspolicyn](/sv/docs/legal/privacy) har hela listan.

## Vissa äldre dagar eller funktioner är låsta {#some-older-days-or-features-are-locked}

Se [Cadence Pro](./cadence-pro.md) för gratisplanens gränser (från version 0.14.0). Om du har prenumererat och ändå ser dem trycker du på **Inställningar → Prenumeration → Återställ köp**.

## Hur rapporterar jag ett fel? {#how-do-i-report-a-bug}

Mejla [admin@cadence.day](mailto:admin@cadence.day) med vad som hände, vad du förväntade dig, din iPhone-modell och appversionen (Inställningar → Om och juridik), eller skriv i [Cadence på Discord](https://discord.gg/cW9gCRA6Kn).
