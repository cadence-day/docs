# Använda Cadence utan konto {#using-cadence-without-an-account}

På iPhone kan du börja använda Cadence utan att registrera dig. På första skärmen trycker du på **Testa Cadence utan konto**. Allt du loggar stannar på din iPhone. Du kan skapa ett konto senare, från Inställningar, om du vill ha dina data på andra enheter.

Gästläget finns bara på iPhone. Webbappen kräver fortfarande ett konto.

## Vad en gäst kan göra {#what-a-guest-can-do}

- Logga timmar, lägga till anteckningar och se dem i **Kalender**.
- Välja en startuppsättning aktiviteter under konfigurationen, och sedan lägga till, byta namn på och ta bort egna.

En gäst har flikarna **Logg**, **Kalender** och **Inställningar**, plus en flik **Analys** som bara visar en låst förhandsvisning.

## Gränser i gratisplanen {#free-limits}

Från version 0.14.0 gäller [gratisplanens gränser](../faq/cadence-pro.md) också för gäster: upp till 9 aktiva aktiviteter, den aktuella månaden och de 6 månaderna före i historiken, och inga tillägg. För att prenumerera på Cadence Pro skapar du först ett konto.

## Vad en gäst inte har {#what-a-guest-doesnt-have}

- **Ingen synk.** Ingenting kopieras till en server och ingenting når webbappen eller andra enheter.
- **Ingen export.** Exporten i Inställningar är till för konton.
- **Inga tillägg.** Plats och Apple Hälsa är av för gäster.
- **Inga moduler eller ögonblick.**
- **Inga diagram i Analys och ingen flik Profil.**
- **Ingen återställning.** Dina data finns bara på den här iPhonen. Om du förlorar eller byter telefon, eller raderar appen, går de inte att få tillbaka. Cadence kan inte återskapa dem åt dig, eftersom Cadence aldrig hade en kopia.

## Var dina data finns {#where-your-data-is}

Dina aktiviteter, timmar, anteckningar, moduler och ögonblick finns i en databas på din iPhone. Aktivitetsnamn och anteckningstext krypteras innan de sparas, med en nyckel som stannar på din iPhone. Liksom andra appdata kan databasen ingå i din iPhones egna säkerhetskopior (till exempel iCloud-säkerhetskopiering, om du använder den). Om nyckeln följer med när du återställer en säkerhetskopia till en ny iPhone har vi inte kunnat bekräfta, så förlita dig inte på det.

En gäst loggar inte in, så Cadence gör ingen inloggnings- eller kontobegäran. Appen gör en sorts begäran: den hämtar den offentliga listan över typer av moduler och ögonblick, och förinställningar för aktiviteter. Begäran innehåller inget konto och inga av dina data. Den når våra servrar, så precis som varje begäran visar den din IP-adress för dem.

## Radera dina data {#delete-your-data}

**Inställningar → Radera data på den här iPhonen** tar bort dina aktiviteter, timmar, anteckningar, moduler och ögonblick från den här iPhonen. Du får bekräfta, och det går inte att ångra. Din krypteringsnyckel finns kvar på iPhone.

## Skapa ett konto senare {#create-an-account-later}

**Inställningar → Skapa ett konto** öppnar först en kort förklaring. Om du fortsätter registrerar du dig, och sedan krypterar Cadence dina data på nytt för ditt nya konto och kopierar dem till kontot, så att du kan öppna dem på webben och på andra enheter. Ingenting på iPhone raderas. Om uppladdningen avbryts stannar dina data på iPhone, och Inställningar erbjuder **Slutför inställningen av synken** så att du kan försöka igen.

Om du loggar in på ett konto som redan har data:

- Cadence ber dig först **länka den här iPhonen** till kontots kryptering. Ingenting flyttas förrän du gör det.
- Cadence skriver aldrig över det kontot redan har. Där en timme på din iPhone överlappar en timme i kontot sparas båda versionerna som en synkkonflikt och du väljer. Om poster överlappar på ett sätt som inte går att reda ut flyttas ingenting, och Cadence säger det.

Mer om vad Cadence samlar in och delar finns i [Integritet och säkerhet](./privacy-security.md) och [Integritetspolicyn](../legal/privacy.md).
