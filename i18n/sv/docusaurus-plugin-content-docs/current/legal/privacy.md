<div class="legal-bg">

# Integritetspolicy för appen Cadence Visual Time Tracking {#privacy-policy-for-cadence-visual-time-tracking-app}

_Ikraftträdandedatum: 24.12.2026_

_Senast uppdaterad: 26.12.2026_

Cadence (”vi”, ”vår” eller ”oss”) har åtagit sig att skydda din integritet. Den här integritetspolicyn beskriver vilken information som appen Cadence (”Appen”, som distribueras via Apple App Store) och webbappen Cadence samlar in, var den lagras, vilka som behandlar den och vilka val du har. Vi har ett återhållsamt förhållningssätt: vi samlar bara in det som Appen behöver för att fungera och för att kunna förbättras.

## Sammanfattning {#summary}

- Dina tidsblock, aktiviteter, anteckningar och mätare lagras **på din iPhone**. Att kopiera dem till ditt Cadence-konto (”Molnsynk”) är **avstängt som standard** och du kan slå på eller stänga av det när som helst.
- Du kan använda Appen **utan konto**. Med ett konto använder din inloggning, ditt konto och dina krypteringsnycklar våra servrar, även när Molnsynk är avstängd.
- **Aktivitetsnamn, anteckningstext och bilder i anteckningar krypteras på din enhet** innan de sparas eller laddas upp. Andra data, till exempel de tider du loggar, är inte end-to-end-krypterade.
- **Kalender, Plats och Apple Hälsa är valfria tillägg.** Det de läser stannar på din iPhone och **laddas aldrig upp** till oss.
- **Du kan ansluta GitHub, Linear, Spotify eller Strava, om du vill.** Din iPhone läser då direkt från ditt konto där. Cadence kan inte ändra något i det, och det som läses **visas för dig, lagras aldrig och skickas aldrig till oss**.
- **Om du prenumererar på Cadence Pro** tar Apple emot betalningen i iPhone-appen. I webbappen tar Stripe emot den via RevenueCats kassa. Vi får aldrig dina kortuppgifter. RevenueCat talar om för Appen om din prenumeration är aktiv.
- **Du kan ansluta en AI-app**, till exempel Claude, ChatGPT eller Cursor, och fråga den om den tid du loggar. Den kan bara läsa, bara det du låter den se, och **aldrig dina anteckningar eller dina krypterade aktivitetsnamn**. Du kan pausa eller koppla bort den när som helst.
- **Vår support kan se en begränsad vy av ditt konto bara om du tillåter det**, under begränsad tid, och aldrig dina aktivitetsnamn eller anteckningar.
- **Med ett konto får du ett välkomstmejl. Vi mejlar dig guider, videor eller journalartiklar bara om du anmäler dig till dem**, och du kan avanmäla dig när som helst. Resend levererar dessa mejl.
- Vi använder ett litet antal tjänsteleverantörer (listade nedan). Vi säljer inte dina data, delar dem inte för reklam och spårar dig inte mellan andra appar och webbplatser.

## Var dina data lagras {#where-your-data-is-stored}

### På din iPhone {#on-your-iphone}

Appen lagrar dina data i en databas på din iPhone. Det omfattar dina aktiviteter, tidsblock (de timmar du loggar), anteckningar, mätare och mätarposter. Liksom andra appdata på din iPhone ingår den här databasen i din iPhones egna säkerhetskopior (till exempel iCloud-säkerhetskopiering, om du använder den), som Apple hanterar under ditt Apple-konto.

Om du slår på dem lagras din **platshistorik och dina hälsovärden** i en separat databas på din iPhone som är **undantagen från iCloud och enhetens säkerhetskopior**. En ny eller återställd iPhone börjar därför utan dem, om du inte flyttar dem själv med **Exportera alla tilläggsdata** (se ”Dina rättigheter och val”).

### Använda Cadence utan konto {#using-cadence-without-an-account}

Du kan välja **Fortsätt utan konto** när du startar Appen. Dina data stannar då enbart på din iPhone: inget du registrerar skickas till våra servrar, och det finns ingen inloggning. Om du tappar bort eller raderar din iPhone kan vi inte återskapa de data. Tilläggen kräver ett konto. Kraschrapporter, produktanalys och prestandamätningar (beskrivna nedan) gäller även utan konto, men de innehåller aldrig det innehåll du registrerar. Du kan skapa ett konto senare under Inställningar.

### I ditt Cadence-konto (Molnsynk) {#in-your-cadence-account-cloud-sync}

**Molnsynk** (Inställningar > Allmänt) avgör om dina aktiviteter, tidsblock, anteckningar, bilder i anteckningar, mätare och mätarposter också kopieras till ditt Cadence-konto på våra servrar.

- **Av (standard, ”lokalt läge”).** De data stannar på din iPhone. De laddas inte upp. Ditt konto, din inloggning och dina krypteringsnycklar använder fortfarande våra servrar (se nedan). Vissa insikter som beräknas på våra servrar kräver att Molnsynk är på.
- **Slå på den.** Innan något laddas upp ber Appen dig bekräfta. Den laddar sedan upp allt du registrerade medan synken var av och kopierar kontots befintliga historik till din iPhone. En skärm med texten ”Synkroniserar dina data” visar förloppet. Därefter laddas nya ändringar upp i bakgrunden.
- **Stänga av den igen.** Synkroniseringen upphör. Ingenting raderas, varken på din iPhone eller i ditt konto: det som redan laddats upp finns kvar i ditt konto tills du raderar det eller raderar ditt konto.
- **Använda webbappen.** Webbappen Cadence visar bara data som finns i ditt Cadence-konto. Om du loggar in i webbappen med samma konto slår Appen på Molnsynk och talar om det för dig. Du kan stänga av den igen under Inställningar > Allmänt. Webbappen slutar då ta emot nya data från din iPhone.
- **Flera enheter.** Molnsynk är fortfarande under utveckling. Förlita dig inte på att den håller flera enheter helt i takt än. Om du ändrar samma data på två enheter kan en av ändringarna utebli på den andra.

### Data som alltid går till våra servrar när du har ett konto {#data-that-always-goes-to-our-servers-when-you-have-an-account}

Även i lokalt läge använder Appen våra servrar för:

- inloggning och hantering av ditt konto (via Clerk, se nedan),
- dina **publika** krypteringsnycklar, som andra enheter du länkar behöver för att kunna läsa dina krypterade data (privata nycklar lämnar aldrig dina enheter),
- länkning av en ny enhet till dina krypteringsnycklar (vi kan inte läsa nycklarna),
- begäranden om radering av konto,
- från version 0.15.0 din Cadence Pro-status och supportåtkomst eller en supportrapport, om du tillåter eller skickar en (se nedan);
- välkomstmejlet, dina e-postval och de mejl du anmäler dig till (se ”E-post från oss” nedan);
- från version 0.15.0 de AI-appar du ansluter, om du ansluter någon (se nedan);
- från version 0.15.0 din iPhones pushadress, om du slår på supportnotiser (se ”Notiser”).

## Information vi samlar in {#information-we-collect}

### Kontoinformation {#account-information}

När du skapar ett konto behandlar vår autentiseringsleverantör Clerk din e-postadress, ditt namn (om du anger ett, eller om det kommer från Apple eller Google när du loggar in med dem), ditt användarnamn, ditt profilfoto (om du lägger till ett, eller det som Google tillhandahåller när du loggar in med Google) och identifieraren för det Apple- eller Google-konto du loggar in med. Du kan logga in med **Logga in med Apple**, **Logga in med Google** eller **din e-postadress**: vi mejlar dig en engångskod för inloggning (konton som redan har ett lösenord kan också använda det). Med Logga in med Apple kan du dölja din e-postadress för oss. Vi får inte ditt lösenord till Apple eller Google. Vi lagrar också små kontoinställningar hos Clerk, till exempel om du har slutfört introduktionen, vilken version av Appen du senast använde och om du använder webbappen.

**E-post från oss**

Det här gäller om du har ett konto.

- **Välkomstmejl.** Ett nytt konto får ett välkomstmejl, med en länk till en kort introduktionsvideo, de första stegen och en länk till dina e-postval. Det är ett servicemeddelande om ditt konto och innehåller ingen marknadsföring, så du behöver inte anmäla dig för att få det.
- **Marknadsföringsmejl, bara om du anmäler dig.** Det finns två ämnen, **Guider och videor** och **Journal** (nya artiklar). Båda är av om du inte slår på dem: med en ruta vid registreringen, som inte är förbockad åt dig, med reglagen i Inställningar eller på sidan för e-postinställningar som våra mejl länkar till.
- **Avanmälan.** Varje marknadsföringsmejl har en avanmälningslänk som fungerar med ett klick. Du kan också stänga av ett ämne i Inställningar eller på inställningssidan, eller be oss göra det på [admin@cadence.day](mailto:admin@cadence.day).
- **Registrering av ditt val.** Som bevis på vad du har godkänt sparar vi på våra servrar, tillsammans med ditt konto, ditt nuvarande val för varje ämne och en historik över varje anmälan och avanmälan, med datum och var du gjorde den. Vi sparar också vilka mejl vi har lagt i kö eller skickat till dig, och när, så att du inte får samma mejl två gånger.
- **Länkar.** Länkarna till inställningar och avanmälan innehåller en slumpmässig kod som skapats för ditt konto. Den är varken din e-postadress eller din kontoidentifierare.
- **Leverans.** **Resend** levererar dessa mejl åt oss. Det får din e-postadress och själva mejlet, inklusive dessa länkar, och för loggar över leveransen. Resend lagrar dessa data i USA ([Resend och GDPR](https://resend.com/security/gdpr)).

### Ditt innehåll för tidsregistrering {#your-time-tracking-content}

- **Aktiviteter**: namn, färg och ordning. **Aktivitetsnamn krypteras på din enhet.**
- **Tidsblock**: start- och sluttid för varje loggad timme och vilken aktivitet den hör till. De är **inte** end-to-end-krypterade.
- **Anteckningar**: **anteckningstext krypteras på din enhet.** Den tid som en anteckning hör till krypteras inte.
- **Bilder i anteckningar** (upp till fyra per anteckning, valda från ditt fotobibliotek): **krypteras på din enhet innan de lämnar den**, med en nyckel som bara dina länkade enheter har. Plats- och kamerauppgifterna som finns lagrade i ett foto tas bort först. Appen laddar upp den krypterade filen till ett privat lagringsutrymme i ditt Cadence-konto bara när Molnsynk är på, och vi kan inte öppna den. Det vi kan se är tekniskt: filstorlekarna, bildens bredd och höjd, dess plats i anteckningen och när den lades till. Bildens beskrivning (alternativtext) krypteras på samma sätt som anteckningstext.
- **Mätare och mätarposter**, inklusive moduler (till exempel humör eller energi) och ögonblick (till exempel en filmtitel, ett betyg och det du skrev om den): **inte** end-to-end-krypterade.

Det här innehållet stannar på din iPhone om inte Molnsynk är på (eller om du använder webbappen, som läser det från ditt konto).

### Prenumerationen Cadence Pro {#cadence-pro-subscription}

Det här gäller från version 0.15.0 av Appen. Du kan prenumerera i iPhone-appen eller i Cadence webbapp.

- **I iPhone-appen säljer Apple** prenumerationen och tar emot betalningen, enligt ditt avtal med Apple. Vi får inte dina kort- eller bankuppgifter.
- **I webbappen säljer vi prenumerationen själva** (Cadence är säljaren, även kallad ”merchant of record”), via en kassa från **RevenueCat**, som använder **Stripe** för att behandla betalningen. Kassan frågar efter din e-postadress, dina betalningsuppgifter och de uppgifter om faktureringsadressen som behövs för att beräkna skatt; den fyller i ditt land utifrån din IP-adress, och du kan ändra det. **Stripe** behandlar dina betalningsuppgifter. Varken vi eller RevenueCat får ditt kortnummer. RevenueCat använder den e-postadress du anger för att skicka kvitton och mejl om din prenumeration, till exempel bekräftelse, förnyelser och betalningsproblem, vart och ett med en länk för att hantera den. Om du anger en rabattkod får RevenueCat koden och tillämpar den. Stripe använder också betalningsinformation för att förhindra bedrägeri, enligt sin egen integritetspolicy.
- **RevenueCat** talar om för Appen och våra servrar om Cadence Pro är aktivt. Det får din **Cadence-kontoidentifierare** och din **köpinformation**, från Apple eller från sin egen kassa på webben: produkten, priset, valutan och landet, eventuell rabattkod, datumen för köp, förnyelse, utgång, uppsägning eller återbetalning och om du har en gratis provperiod. Som vid varje internetanslutning får det också din IP-adress och tekniska uppgifter som versionerna av Appen och operativsystemet. När du är inloggad utan aktiv prenumeration frågar Appen ändå RevenueCat om det finns ett köp, så RevenueCat får då också din kontoidentifierare.
- Vi skickar **inte** ditt namn, din e-postadress eller något av det du loggar i Cadence till RevenueCat, och vi använder det inte för reklam. På webben anger du själv din e-postadress i RevenueCats kassa.
- **På våra servrar** sparar vi, tillsammans med din kontoidentifierare, prenumerationens tillstånd: produkten, butiken, om den är aktiv, en provperiod, förnyas eller är uppsagd, de relaterade datumen och länken för att hantera den. Vi sparar också de meddelanden som RevenueCat skickar oss om ändringar av den. De innehåller inte priset.
- Om du använder Appen utan konto kan du inte prenumerera, och Appen kontaktar inte RevenueCat.

### Supportåtkomst och supportrapporter (valfritt) {#support-access-and-support-reports-optional}

Detta gäller från version 0.15.0 av Appen, och bara om du har ett konto. Det finns för att vi ska kunna hjälpa dig med ett problem.

**Supportåtkomst.** Vår support kan begära att få se ditt konto, med en anledning som synkronisering eller saknade namn. Begäran visas i Appen. **Ingenting visas för supporten om du inte tillåter det.**

- **Hur länge:** 1 timme. Du kan förlänga den till 4 eller 24 timmar, räknat från när du tillät den, och du kan avbryta den när som helst under **Inställningar > Hjälp > Supportåtkomst**. Därefter måste supporten fråga igen.
- **Vad supporten kan se**, av de data som finns i ditt Cadence-konto: dina aktiviteters färger, ikoner, ordning och status, de tider du loggade de senaste 14 dagarna och vilken aktivitet de hör till, om varje aktivitetsnamn är krypterat, okrypterat eller tomt, samt tekniska uppgifter, till exempel hur många anteckningar, modulposter och länkade enheter du har, vilka inbyggda moduler du använder, om du har Cadence Pro och när data senast kom in. Om du skickade en supportrapport kan de se den också.
- **Vad supporten inte kan se:** aktivitetsnamn, anteckningstext, bilder, det du angav i moduler och ögonblick, namnen på moduler du skapade och dina krypteringsnycklar. Vyn är **skrivskyddad**: supporten kan inte ändra något.
- **Vad du kan kontrollera:** Appen listar tidigare begäranden och varje gång supporten öppnade något.

**Supportrapporter.** Du kan skicka en rapport själv under **Inställningar > Hjälp**. Appen visar dig hela rapporten innan du skickar den. Den innehåller Appens version, operativsystem, språk och tidszon, Molnsynkens tillstånd, om den här enheten har krypteringsnycklar, om varje aktivitetsnamn var synligt, tomt eller oläsligt (aldrig själva namnet) och senaste felmeddelanden. Appen tar bort aktivitetsnamn från felmeddelanden, men läs dem gärna innan du skickar. När du skickar rapporten kan supporten öppna den, utan en separat begäran.

### Tillägg: Kalender, Plats och Apple Hälsa (valfritt) {#extensions-calendar-location-and-apple-health-optional}

Tillägg lägger till information bredvid de timmar du loggar. Varje tillägg är **avstängt tills du slår på det** under **Inställningar > Tillägg**, kräver ett konto, och iOS ber om ditt tillstånd första gången. Varje tilläggs sida i Inställningar visar vad det kan läsa, var dess data lagras och hur du raderar dem. Det som de tre inbyggda tilläggen läser stannar på din iPhone och **laddas aldrig upp** till våra servrar. Det ingår inte i Molnsynk.

#### Kalender {#calendar}

- Appen **läser** händelserna i kalendrarna på din iPhone (titel, start- och sluttid samt kalenderns färg) för att visa dem bredvid den timme du öppnar och i dagens agenda.
- Händelserna läses direkt från din iPhone varje gång de visas och finns bara i minnet. De **lagras, synkroniseras eller laddas aldrig upp** av Appen, och Appen skapar, ändrar eller raderar aldrig kalenderhändelser. Den har inte åtkomst till Påminnelser.
- Stäng av det under Inställningar > Tillägg > Kalender, och återkalla åtkomsten under iOS-inställningar > Integritet och säkerhet > Kalendrar.

#### Plats {#location}

- Appen ber om platsåtkomst **När appen används** enbart. Den ber aldrig om åtkomst ”Alltid” och registrerar inte din plats i bakgrunden.
- När du loggar en timme läser Appen din aktuella position **en gång**, med ungefärlig precision (ungefär 100 meter, inte navigeringsnoggrannhet; iOS-reglaget ”Exakt plats” respekteras), och sparar den som plats för den timmen, så att Appen kan visa var dina timmar utspelade sig på en karta.
- **Platshistoriken lagras bara på din iPhone**, i den databas som är undantagen från säkerhetskopior. Den **laddas aldrig upp** till våra servrar. Själva kartan ritas på din iPhone med Apple Kartor.
- Om du stänger av Plats upphör registreringen men historiken finns kvar. **Inställningar > Tillägg > Plats > Radera platshistoriken** raderar den. Platshistoriken sparas tills du raderar den eller raderar Appen.

#### Apple Hälsa {#apple-health}

- Appen **läser** de här typerna från Apple Hälsa, som summor per timme: puls, vilopuls, pulsvariabilitet, steg, gång- och löpsträcka, cykelsträcka, antal trappor, träningsminuter, stå-timmar, aktiv energi, sömn, träningspass och mindfulness-minuter. Du väljer vilka i iOS behörighetsblad. Den läser inget annat, och inga kliniska hälsojournaler.
- **Den skriver aldrig något till Apple Hälsa.** iOS kräver att Appen innehåller en beskrivning för att skriva till Hälsa eftersom Appen har HealthKit-behörigheten, men Appen använder den inte.
- **Hälsodata lagras bara på din iPhone**, i den databas som är undantagen från säkerhetskopior. De **laddas aldrig upp** till våra servrar och ingår inte i Molnsynk.
- Hälsodata **används inte för reklam, marknadsföring eller datautvinning, säljs inte, delas inte med någon tredje part** och används inte för något annat ändamål än att visa dem för dig i Appen.
- **Inställningar > Tillägg > Hälsa > Radera hälsohistoriken** raderar dem. Du kan också när som helst återkalla åtkomsten i appen Hälsa (Delning > Appar > Cadence). Hälsovärden sparas tills du raderar dem eller raderar Appen.

### Anslutna tjänster: GitHub, Linear, Spotify och Strava (valfritt) {#connected-services-github-linear-spotify-and-strava-optional}

De här tilläggen visar vad du gjorde i en annan tjänst bredvid de timmar du loggar. De fungerar först när du **ansluter ditt eget konto** under **Inställningar > Tillägg**, på tjänstens inloggningssida. De finns bara i iPhone-Appen.

| Tjänst | Vad Appen läser | Vad det används till |
| --- | --- | --- |
| **GitHub** | Din kontoidentifierare och ditt namn, dina commits (identifierare, titel och tid), pull requests du öppnade, sammanfogade eller granskade (nummer, titel, länk och tider), samt deras repository och organisation, inklusive om repositoryt är privat. **Aldrig din kod.** | Commits och pull requests för en timme |
| **Linear** | Ärenden som är tilldelade dig: identifierare, titel, länk, när de påbörjades och slutfördes, poäng samt namnen på projektet och teamet | De ärenden du påbörjade eller slutförde under en timme eller en dag |
| **Spotify** | De spår du spelade senast (upp till 50): titel, artist, länk, längd och när du spelade dem | Musiken du spelade under en timme |
| **Strava** | Dina aktiviteter runt den timme du öppnar: namn, sport, starttid, rörelsetid och distans. **Inte dina rutter eller din puls.** | De aktiviteter du startade under en timme |

- **Endast läsning.** Appen kan inte skapa, ändra eller radera något i de här tjänsterna.
- **Behörigheten kan vara bredare än det Appen läser.** GitHubs behörighet för commits omfattar också filerna i de repositoryn du väljer, och Linears omfattar allt du kan läsa där. Appen ber de här tjänsterna bara om det som tabellen anger.
- **Lagras inte.** Appen läser den här informationen när den visar den för dig. Den håller den i din iPhones minne medan den visas och i upp till två minuter, så att den inte behöver fråga två gånger, och sparar den aldrig. Den ingår inte i Molnsynk, exporter, analys eller kraschrapporter, och vi får den aldrig.
- **Din inloggning** till varje tjänst lagras i din iPhones säkra lagring (Nyckelringen, Keychain), bara på den iPhonen och inte i säkerhetskopior. För **Spotify och Strava** använder du en app som du själv registrerar hos dem. Dess Client ID och, för Strava, dess Client Secret lagras på samma plats och skickas bara till den tjänsten.
- **Inloggning till GitHub och Linear går via vår server.** De här tjänsterna kräver en hemlighet som inte kan förvaras i en app. Vår server vidarebefordrar din inloggning till tjänsten och tillbaka till din iPhone när du ansluter, när inloggningen förnyas och när du kopplar från. Den lagrar den inte och skriver den inte i sina loggar, som bara noterar vilken tjänst det gällde och om steget lyckades. Vi använder den inte för att läsa ditt konto. Inloggningar till Spotify och Strava passerar inte vår server.
- **Vad tjänsten får veta.** Din iPhone kontaktar tjänsten direkt, så tjänsten får din IP-adress och ser vilken app som ber om vad. Den hanterar detta, och ditt konto, enligt sin egen integritetspolicy: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Koppla från.** **Inställningar > Tillägg**, sedan tjänsten, sedan **Koppla från** raderar inloggningen från din iPhone. För GitHub, Linear och Strava ber Appen också tjänsten att upphäva den. Spotify erbjuder inget sätt att göra det från Appen, så du kan också ta bort åtkomsten i ditt Spotify-konto. **Koppla från och radera data** raderar även det Client ID och den Client Secret du angav. Att logga ut från Cadence raderar allt detta från din iPhone, och det gör även radering av ditt konto.

### Anslutna AI-appar (valfritt) {#connected-ai-apps-optional}

Det här gäller från version 0.15.0 av Appen. Du kan ansluta en AI-app, till exempel Claude, ChatGPT eller Cursor, till ditt Cadence-konto och fråga den om den tid du har loggat. I AI-appen lägger du till en connector med adressen `https://app.cadence.day/mcp` och loggar in med ditt Cadence-konto. Bara AI-appar på Cadences lista kan ansluta. Du hanterar dem under **Inställningar > Integritet > Anslutna AI-appar**, i iPhone-appen och i webbappen.

En AI-app läser det som finns i ditt Cadence-konto på våra servrar, så Molnsynk måste vara på. Det du loggar medan Molnsynk är av stannar på din iPhone, och ingen AI-app kan läsa det.

- **Inloggning.** Du loggar in via Clerk, vår autentiseringsleverantör, med OAuth. AI-appen får en åtkomsttoken för ditt Cadence-konto, aldrig ditt lösenord. Vår server kontrollerar token hos Clerk vid varje begäran.
- **Vad en AI-app kan läsa.** Du väljer det för varje app för sig, på appens skärm:
  - **Loggad tid** (på när du ansluter): när vart och ett av dina tidsblock börjar och slutar, med en kod i stället för aktivitetens namn, och summor som räknats ut från dem.
  - **Aktiviteter** (på när du ansluter): varje aktivitets färg och ikon och om den är arkiverad, med samma kod.
  - **Aktivitetsnamn** (av tills du slår på dem): bara de namn du väljer att dela, ett i taget, och som du kan formulera om för AI-appen. **Ett delat namn är inte end-to-end-krypterat.** Det skickas till Cadence och sparas på våra servrar som läsbar text, och varje ansluten AI-app som får se namn kan läsa det. Det raderas från våra servrar så snart ingen ansluten app får se namn.
  - **Hur långt tillbaka:** de senaste 30 dagarna, 90 dagar (standard), 1 år eller allt.
- **Vad en AI-app aldrig kan läsa:** dina anteckningar, bilder i anteckningar, moduler och ögonblick, de aktivitetsnamn du inte delar (de förblir krypterade), dina kontouppgifter och dina krypteringsnycklar. Den kan bara läsa: den kan inte skapa, ändra eller radera något i Cadence.
- **AI-leverantören.** Det Cadence returnerar till en AI-app tas emot av företaget som driver appen, enligt ditt avtal med det företaget och dess integritetspolicy, inte vår. AI-appen kan ha andra verktyg som kan föra vidare det den läser, och det kan vi inte hindra. När du pausar eller kopplar bort en app raderas inte det den redan har fått.
- **Expos hosting för vidare begärandena.** Vår adress `app.cadence.day` hostas av Expo, vars hosting körs på Cloudflare. Varje begäran från en AI-app, med dess åtkomsttoken och den IP-adress den kommer från, går genom Expos hosting till vår server hos Supabase, och svaret går tillbaka samma väg. Vår kod där sparar ingenting och loggar ingenting om begäran eller svaret. Expo kan registrera tekniska uppgifter om varje begäran, till exempel tid och adress, enligt sin egen integritetspolicy.
- **Åtkomstloggen.** För varje begäran en AI-app gör sparar vi tidpunkten, vilken app det var, vad den bad om (till exempel ”läs din loggade tid”), hur många resultat den fick och om begäran tilläts eller nekades och varför. Vi sparar aldrig de frågor du ställer till AI-appen, begärans detaljer eller svaren. Du kan se varje apps senaste 20 begäranden på dess skärm. **Åtkomstloggen raderas efter 90 dagar.**
- **Vad vi sparar om varje anslutning:** appens namn och webbadress, vad du låter den se och hur långt tillbaka, om den är aktiv, pausad eller bortkopplad, och när du anslöt den och senast använde den. Vi sparar detta tills du raderar ditt konto. Vår servers tekniska logg noterar typen av begäran, om den tilläts och hur lång tid den tog, aldrig vem som frågade, vilken app det var eller vad som frågades eller svarades.
- **Pausa och koppla bort.** **Tillåt AI-appar att läsa mina data** pausar alla appar på en gång. På varje apps skärm kan du stänga av vad den får se, pausa den eller koppla bort den. En ändring gäller från appens nästa begäran. En bortkopplad app nekas, även om den loggar in igen, tills du tillåter den på nytt, och den ser sedan inga aktivitetsnamn förrän du slår på dem igen. En app som inte används på 90 dagar pausas automatiskt. Bortkoppling blockerar appen i Cadence direkt; du kan också ta bort Cadence i AI-appens egna inställningar.

### Kamera och foton {#camera-and-photos}

- **Kamera**: för att skanna QR-koden när du länkar en ny enhet till dina krypteringsnycklar, och för att ta ett profilfoto om du väljer det.
- **Fotobibliotek**: för att välja ett profilfoto och för att lägga till bilder i dina anteckningar. Appen läser bara de bilder du väljer, och den sparar ingenting i ditt fotobibliotek.

Appen har inte åtkomst till dina kontakter eller din mikrofon, och den spelar inte in ljud.

### Notiser {#notifications}

Den valfria dagliga påminnelsen schemaläggs på din iPhone. Den använder inte pushnotiser.

**Supportnotiser (valfritt).** Det här gäller från version 0.15.0 av iPhone-appen, och bara om du har ett konto. Du kan be om att få veta när vår support ber om att få se ditt konto: slå på **Meddela mig när supporten frågar** under **Inställningar > Hjälp > Supportåtkomst**, eller direkt efter att du skickat en supportrapport, och tillåt notiser när iOS frågar. Först då får Appen en pushadress för den här iPhonen och sparar den på våra servrar, tillsammans med din kontoidentifierare och en slumpmässig identifierare som Appen skapar för den här iPhonen (inte Apples identifierare för din enhet).

- **Hur den skickas.** När supporten ber om att få se ditt konto skickar vår server notisen ”Cadence support has a question for you” via **Expos pushtjänst**, som för den vidare till **Apple Push Notification service**, som levererar den till din iPhone. De får pushadressen och den meningen. Notisen säger aldrig vad begäran gäller och innehåller inget av det du loggar. Du får högst en per begäran. Om du trycker på den öppnas begäran i Appen; den tillåter aldrig något av sig själv.
- **Stänga av den.** Om du stänger av den, loggar ut eller raderar ditt konto tas pushadressen bort från våra servrar, och Appen ber också iOS att inte ta emot fler pushnotiser för den. Det andra steget fungerar utan uppkoppling, så du får inga fler notiser även om vår server inte kan nås.
- **Om vår server inte svarar när du loggar ut.** Appen väntar i upp till 4 sekunder. Om vår server inte har svarat då får du ändå inga fler notiser, men pushadressen kan ligga kvar på våra servrar tills du öppnar Appen på den här iPhonen med samma konto igen, ett annat konto slår på supportnotiser på den här iPhonen, Expo rapporterar att adressen inte längre är giltig, eller 120 dagar har gått. För det nya försöket sparar Appen på iPhonen bara din kontoidentifierare, aldrig din inloggning.
- **Utgång.** En pushadress som Appen inte har bekräftat på 120 dagar raderas. Ett konto sparar pushadresser för högst 10 iPhones; de som setts längst tillbaka raderas först.

### Produktanalys (PostHog) {#product-analytics-posthog}

För att förstå hur Appen används och förbättra den skickar iPhone-Appen användningshändelser till PostHog varje gång den körs, med eller utan konto: till exempel att Appen installerades, uppdaterades, öppnades eller flyttades till bakgrunden, och vilka skärmar som visades, tillsammans med enhets- och appinformation (enhetsmodell, operativsystem och version, appversion, språk och en slumpmässig identifierare som PostHog skapar på din enhet). Den slumpmässiga identifieraren är **inte kopplad till ditt konto eller din identitet**: Appen talar aldrig om för PostHog vem du är, och händelserna används inte för att spåra dig över andra företags appar eller webbplatser eller för reklam. Appen skickar inte ditt namn, din e-postadress, din Cadence-kontoidentifierare, aktivitetsnamn, anteckningar, bilder, kalenderhändelser, plats, hälsodata eller något innehåll du registrerar, och den spelar inte in din skärm. Länkar som öppnar Appen rensas från sina privata delar innan någon händelse skickas. Den här analysen används inte i webbappen. Vi använder PostHogs EU-moln, som lagrar dessa data i EU (Frankfurt, Tyskland).

### Kraschrapporter och diagnostik (Sentry) {#crash-reports-and-diagnostics-sentry}

När Appen kraschar eller stöter på ett fel, inklusive ett misslyckande att kryptera eller dekryptera dina data, skickar den en rapport till Sentry så att vi kan åtgärda problemet. En rapport innehåller tekniska uppgifter: feltyp och felmeddelande, var i Appens kod det hände, version av Appen och operativsystemet samt enhetsmodellen, och en kort lista över Appens senaste tekniska steg. Innan en rapport lämnar din iPhone tar Appen bort e-postadresser, konto- och postidentifierare, inloggningstoken, krypterade data och fält som anteckningstext, namn, titlar och platser. Rapporter innehåller **aldrig** dina krypteringsnycklar, skärmbilder av Appen eller det innehåll du registrerar, och de är inte kopplade till ditt konto.

### Appens prestanda (Expo) {#app-performance-expo}

Appen skickar prestandamätningar till Expo, plattformen den är byggd på: till exempel hur lång tid det tar för Appen att starta och att visa en skärm, med skärmens namn, enhetsmodell, operativsystem och appversion. Dessa mätningar innehåller inte ditt innehåll.

## Hur vi använder din information {#how-we-use-your-information}

Vi använder din information för att:

- tillhandahålla Appen och ditt konto, inklusive inloggning, Molnsynk, webbappen och länkning av enheter,
- visa dina aktiviteter, din tid, dina anteckningar, bilder, mätare, insikter och, om du slår på dem, dina kalenderhändelser, din karta, dina hälsovärden och information från de tjänster du ansluter,
- tillhandahålla Cadence Pro om du prenumererar, i Appen eller på webben, och tillämpa gränserna i den kostnadsfria planen;
- svara de AI-appar du ansluter, med bara det du låter dem se, och visa dig vad de har frågat efter;
- hjälpa dig när du vänder dig till supporten, med den åtkomst du tillåter eller den rapport du skickar,
- skicka dig välkomstmejlet och, om du anmäler dig, guider, videor och journalartiklar;
- hitta och åtgärda problem och förbättra Appen.

Vi säljer, hyr ut eller delar inte dina personuppgifter med andra för deras reklam eller marknadsföring, och vi spårar dig inte mellan andra företags appar eller webbplatser. Resend skickar vår egen e-post för vår räkning, som vår tjänsteleverantör. Vi lämnar bara ut data när det krävs enligt lag (till exempel för att följa ett giltigt domstolsbeslut).

## Rättsliga grunder {#legal-bases}

Enligt EU:s allmänna dataskyddsförordning (GDPR) stöder vi oss på följande rättsliga grunder:

- **För att tillhandahålla den tjänst du registrerade dig för (avtalets fullgörande):** ditt konto och din inloggning, krypteringsnycklar och länkning av enheter, Molnsynk, bilder i anteckningar och webbappen, Cadence Pro, betalningen för det på webben och dess prenumerationsstatus, välkomstmejlet, dataexport och radering av konto.
- **Vårt berättigade intresse av att hålla Cadence igång och förbättra det:** kraschrapporter och diagnostik (Sentry), produktanalys (PostHog) och prestandamätningar (Expo). Dessa omfattar aldrig det innehåll du registrerar.
- **Ditt samtycke:** Kalender, Plats och Apple Hälsa. Du slår på dem själv, iOS ber om ditt tillstånd och du kan när som helst återkalla det under Inställningar > Tillägg, i iOS-inställningarna eller i appen Hälsa. Att återkalla påverkar inte det som registrerades tidigare, använd raderingsalternativen för att ta bort det.
- **Ditt samtycke, även för anslutna tjänster:** GitHub, Linear, Spotify och Strava. Du ansluter var och en själv och kan när som helst koppla från den under Inställningar > Tillägg.
- **Ditt samtycke, för supportåtkomst och supportrapporter:** du tillåter varje begäran, eller skickar varje rapport, själv. Du kan när som helst avbryta supportåtkomsten under Inställningar > Hjälp > Supportåtkomst. Detsamma gäller supportnotiser: du slår på dem själv och kan stänga av dem när som helst under Inställningar > Hjälp > Supportåtkomst.
- **Ditt samtycke, för marknadsföringsmejl:** guider, videor och journalartiklar. Du anmäler dig till varje ämne och kan när som helst dra tillbaka ditt samtycke, som beskrivs under ”E-post från oss”. Att dra tillbaka samtycket påverkar inte mejl som skickats tidigare.
- **Ditt samtycke, för anslutna AI-appar:** du ansluter varje AI-app själv, väljer vad den får se och väljer varje aktivitetsnamn du delar. Åtkomstloggen är en del av detta, så att du kan se vad varje app har frågat efter. Du kan när som helst dra tillbaka ditt samtycke genom att stänga av en typ, pausa en app, pausa alla appar eller koppla bort en under Inställningar > Integritet > Anslutna AI-appar. Att dra tillbaka samtycket påverkar inte det en app fått tidigare.
- **Rättsliga skyldigheter:** där vi enligt lag måste behålla eller lämna ut uppgifter, inklusive att kunna visa att du har samtyckt till e-post.

## Tjänsteleverantörer {#service-providers}

Vi använder följande leverantörer för att driva Cadence. Var och en behandlar data endast för att tillhandahålla sin tjänst till oss, enligt sin egen integritetspolicy:

- **Clerk**: inloggning och kontohantering (e-post, namn, användarnamn, profilbild, identifierare för Apple- eller Google-kontot, kontoinställningar) och från version 0.15.0 inloggningen för de AI-appar du ansluter och kontrollen av deras åtkomsttokens. [Clerks integritetspolicy](https://clerk.com/privacy)
- **Supabase**: vår databas, fillagring och serverfunktioner (data som synkas från ditt konto och krypterade bilder när Molnsynk är på, publika krypteringsnycklar, status för Cadence Pro, supportåtkomst och rapporter, e-postval och utskick, pushadresser för supportnotiser, anslutna AI-appar, deras åtkomstlogg och de namn du delar med dem, radering av konto). [Supabases integritetspolicy](https://supabase.com/privacy)
- **PostHog**: produktanalys, som beskrivs ovan, i dess EU-moln. [PostHogs integritetspolicy](https://posthog.com/privacy)
- **Sentry**: kraschrapporter och diagnostik, som beskrivs ovan. [Sentrys integritetspolicy](https://sentry.io/privacy/)
- **Expo**: appuppdateringar och prestandamätningar, som beskrivs ovan, och hostingen av webbappen på `app.cadence.day`, som från version 0.15.0 också för vidare begäranden från anslutna AI-appar till vår server. Expos hosting körs på Cloudflare. Från version 0.15.0 skickar Expos pushtjänst också supportnotiser, om du slår på dem (din iPhones pushadress och notisens mening). [Expos integritetspolicy](https://expo.dev/privacy)
- **RevenueCat** (från version 0.15.0): prenumerationsstatus och kassan på webben, som beskrivs ovan (kontoidentifierare, köpinformation och på webben din e-postadress och eventuell rabattkod). [RevenueCats integritetspolicy](https://www.revenuecat.com/privacy)
- **Stripe** (från version 0.15.0): behandlar betalningen när du prenumererar på webben, som beskrivs ovan (dina betalningsuppgifter och uppgifter om faktureringsadressen). [Stripes integritetspolicy](https://stripe.com/privacy)
- **Resend**: leverans av e-post, som beskrivs under ”E-post från oss” (din e-postadress och de mejl vi skickar dig). [Resends integritetspolicy](https://resend.com/legal/privacy-policy)
- **Apple**: App Store och köp i appen, Logga in med Apple, Apple Push Notification service (för supportnotiser, om du slår på dem), Kalender, Apple Hälsa, Apple Kartor och iCloud-säkerhetskopiering, enligt ditt avtal med Apple.
- **Google**: Logga in med Google, om du använder det, enligt ditt avtal med Google.

**GitHub, Linear, Spotify och Strava** är inte våra tjänsteleverantörer. Om du ansluter någon av dem läser din iPhone från ditt konto där, enligt ditt eget avtal med den tjänsten. Vi skickar dem inget av det du registrerar i Cadence. Vår serverfunktion för inloggning till GitHub och Linear körs hos Supabase.

**De AI-appar du ansluter** är inte heller våra tjänsteleverantörer. Företaget som driver var och en av dem tar emot det Cadence returnerar till den, enligt ditt eget avtal med det företaget.

## Internationella överföringar av data {#international-data-transfers}

Vi strävar efter att få dina data behandlade inom Europeiska unionen, som är vår huvudmarknad. Till exempel lagras vår produktanalys i PostHogs EU-moln i Frankfurt, Tyskland. Några av våra leverantörer har sitt säte i, eller använder infrastruktur i, andra länder. Clerk, Sentry, Expo, RevenueCat, Resend och Stripe är till exempel amerikanska företag. Vi har också användare i USA och i Asien (Singapore), så dina data kan också behandlas där.

När personuppgifter från EU överförs utanför EU anger våra leverantörer i sin egen offentliga dokumentation att de skyddar överföringen på följande sätt:

- **Clerk**: EU:s standardavtalsklausuler och självcertifiering enligt dataskyddsramverket mellan EU och USA (EU-U.S. Data Privacy Framework) ([Clerks DPA](https://clerk.com/legal/dpa)).
- **Supabase**: EU:s standardavtalsklausuler ([Supabases DPA](https://supabase.com/legal/dpa)).
- **Sentry**: dataskyddsramverket mellan EU och USA, med EU:s standardavtalsklausuler som reservlösning ([Sentrys DPA](https://sentry.io/legal/dpa/)).
- **Expo**: dataskyddsramverket mellan EU och USA, samt standardavtalsklausuler eller andra lämpliga mekanismer där det krävs ([Expos integritetspolicy](https://expo.dev/privacy)).
- **RevenueCat**: EU:s standardavtalsklausuler ([RevenueCats DPA](https://www.revenuecat.com/dpa)).
- **Stripe**: EU-U.S. Data Privacy Framework ([Stripes integritetspolicy](https://stripe.com/privacy)).
- **Resend**: EU:s standardavtalsklausuler och certifiering enligt EU-U.S. Data Privacy Framework ([Resend och GDPR](https://resend.com/security/gdpr), [Resends DPA](https://resend.com/legal/dpa)).
- **PostHog**: data lagras i dess EU-moln ([PostHogs GDPR-guide](https://posthog.com/docs/privacy/gdpr-compliance)).

Om du ansluter GitHub, Linear, Spotify eller Strava kontaktar din iPhone den tjänsten direkt. Den kan behandla begäran utanför EU, till exempel i USA, enligt sin egen integritetspolicy. Detsamma gäller företaget som driver en AI-app du ansluter, och det det får från Cadence. Begäranden från AI-appar går genom Expos hosting, som körs på Cloudflares nätverk och kan behandla dem utanför EU.

Du kan be oss om mer information om de här skyddsåtgärderna på [admin@cadence.day](mailto:admin@cadence.day).

## Datasäkerhet {#data-security}

- All trafik mellan Appen och våra servrar krypteras under överföring med TLS.
- Vår databasleverantör krypterar lagrade data i vila.
- **Aktivitetsnamn, anteckningstext och bilder i anteckningar är end-to-end-krypterade** med AES-256-GCM: de krypteras på din enhet innan de sparas eller laddas upp, och bara dina enheter har de privata nycklar som behövs för att läsa dem. Vi kan inte läsa dem.
- **Andra data är inte end-to-end-krypterade**: det gäller bland annat tiderna för dina tidsblock, aktiviteternas färger, mätarposter, dina kontouppgifter och alla andra data som inte anges ovan som krypterade. På våra servrar skyddas de av åtkomstkontroller och den kryptering i vila som beskrivs ovan. Platshistorik och hälsovärden når aldrig våra servrar, och på din iPhone skyddas de av iOS egen filskyddsfunktion.
- Dina privata krypteringsnycklar lagras i din iPhones säkra lagring (Nyckelringen, Keychain). För att använda dina data på en annan enhet länkar du den: den nya enheten visar en QR-kod, en enhet som redan har dina nycklar skannar den, och du bekräftar att båda enheterna visar samma säkerhetsnummer. Nycklar skickas aldrig till oss i en form som vi kan läsa.

## Dina rättigheter och val {#your-rights-and-choices}

Du kan:

- **Se och rätta** dina data i Appen när som helst.
- **Behålla dina data på din iPhone** genom att lämna Molnsynk avstängd, eller sluta synkronisera när som helst.
- **Stänga av Kalender, Plats eller Hälsa** under Inställningar > Tillägg, och återkalla behörigheten i iOS-inställningarna eller i appen Hälsa.
- **Koppla från GitHub, Linear, Spotify eller Strava** under Inställningar > Tillägg, och ta bort Cadences åtkomst i ditt konto där.
- **Pausa eller koppla bort AI-appar**, ändra vad var och en får se och se vad var och en har frågat efter, under Inställningar > Integritet > Anslutna AI-appar.
- **Sluta få marknadsföringsmejl** med avanmälningslänken i ett sådant mejl, reglagen i Inställningar eller sidan för e-postinställningar.
- **Radera** enskilda poster och bilder, din platshistorik eller din hälsohistorik i Appen.
- **Exportera** dina data:
  - **Inställningar > Allmänt > Exportera alla data** sparar dina aktiviteter, tidsblock, anteckningar, mätare och mätarposter från din iPhone, i läsbar form (Appen dekrypterar dem på din iPhone för filen). Om du har bilder i anteckningar är filen en ZIP-fil som också innehåller bilderna, dekrypterade på din iPhone, och en lista över bilder som inte kunde tas med (till exempel en som ännu inte laddats ned till den här iPhonen). Filen skapas på din iPhone och lämnas till iOS delningsblad. Vi får ingen kopia.
  - **Inställningar > Tillägg > Exportera alla tilläggsdata** sparar din plats- och hälsohistorik i en fil som skyddas av en lösenfras som du väljer och som du kan importera på en annan iPhone. Vi kan inte återskapa lösenfrasen.
- **Radera ditt konto** (se nedan).
- **Be oss** få tillgång till, rätta, exportera eller radera dina data, eller begränsa eller invända mot användningen av dem. En kopia av data i ditt Cadence-konto omfattar dina anslutna AI-appar under nyckeln `ai_apps`: varje anslutning och dess inställningar, de namn du delar och åtkomstloggen. Du har också rätt att lämna in ett klagomål till en dataskyddsmyndighet.

För att utöva någon av dessa rättigheter kontaktar du oss på: [admin@cadence.day](mailto:admin@cadence.day) eller [dev@cadence.day](mailto:dev@cadence.day).

Kontorsadress: 2 Danziger Str, Berlin 10435, Tyskland

## Radering av konto {#account-deletion}

Du kan radera ditt konto i Appen: **Inställningar > Konto > Ta bort konto** (det kräver en anslutning). När du bekräftar:

1. Ditt inloggningskonto, inklusive ditt profilfoto, raderas från våra servrar och från Clerk **omedelbart**, så du kan inte längre logga in.
2. Dina filer i vår lagring, inklusive **bilder du lade till i anteckningar**, **raderas omedelbart** och kan inte återställas.
3. Resten av de data som lagras i ditt Cadence-konto **schemaläggs för permanent radering 7 dagar senare**.
4. Appen loggar ut dig.

De data som raderas efter 7 dagar omfattar din prenumerationsstatus, alla supportbegäranden, vyer och rapporter, dina e-postval, deras historik och vår registrering av de mejl som lagts i kö eller skickats till dig, samt dina anslutna AI-appar, de namn du delar med dem och deras åtkomstlogg. Från det ögonblick du bekräftar nekas anslutna AI-appar. Vi ber också RevenueCat att radera sin post om dig. **Att radera ditt konto avslutar inte en Cadence Pro-prenumeration**: om du prenumererade i iPhone-appen, avsluta den i inställningarna för ditt Apple-konto, annars fortsätter Apple att debitera dig. Apple för sin egen förteckning över dina köp. Om du prenumererade på webben, avsluta den under Inställningar > Prenumeration innan du raderar ditt konto. Stripe för sin egen förteckning över dina betalningar.

Radering av konto kan inte ångras från Appen. Data som bara lagras på din iPhone (inklusive plats- och hälsohistorik) finns inte på våra servrar, och för att ta bort dem från din iPhone raderar du Appen. Kopior i dina egna iPhone-säkerhetskopior hanteras av Apple under ditt Apple-konto. Utan konto tar **Inställningar > Radera data på den här iPhonen** bort dina data från Appen.

## Lagring av data {#data-retention}

- **Data på din iPhone** finns kvar där tills du raderar dem, raderar Appen eller raderar enheten.
- **Data i ditt Cadence-konto** sparas så länge ditt konto finns och raderas enligt beskrivningen under Radering av konto. En bild som du raderar i Appen tas bort från lagringen när raderingen når våra servrar.
- **Kalenderhändelser** och det som Appen läser från **GitHub, Linear, Spotify och Strava** lagras inte alls av Appen.
- **Dina inloggningar till anslutna tjänster** finns kvar i din iPhones Nyckelring (Keychain) tills du kopplar från, loggar ut eller raderar ditt konto. Om du raderar Appen utan att göra det kan iOS behålla dem på iPhonen. Appen raderar dem första gången den använder en ansluten tjänst efter att du installerat den igen.
- **Din prenumerationsstatus** sparas så länge ditt konto finns. De meddelanden vi får från RevenueCat raderas efter 90 dagar.
- **Anslutna AI-appar:** varje anslutning och dess inställningar sparas tills du raderar ditt konto. De namn du delar raderas så snart ingen ansluten app får se namn. Åtkomstloggen raderas efter 90 dagar.
- **Dina e-postval, deras historik och vår registrering av mejl till dig** sparas så länge ditt konto finns, även efter att du avanmält dig, och raderas tillsammans med resten av dina kontodata.
- **Resends loggar** över mejl sparas av Resend enligt dess egna lagringstider; det anger 30 dagar för e-post- och loggdata i sina planer Free, Pro och Scale ([Resend security](https://resend.com/security)).
- **Pushadresser för supportnotiser** raderas när du stänger av dem, loggar ut eller raderar ditt konto (med undantaget som beskrivs under ”Notiser”), och i alla fall när Appen inte har bekräftat dem på 120 dagar.
- **Supportrapporter** raderas efter 30 dagar. **Supportbegäranden och listan över vad supporten öppnade** raderas efter 12 månader.
- **Analys, kraschrapporter och prestandadata** sparas av PostHog, Sentry och Expo under den lagringstid som är angiven för vårt konto hos respektive leverantör, och raderas därefter.
- Vi kan spara information längre där lagen kräver det.

## Barns integritet {#childrens-privacy}

Appen är inte avsedd för barn under 16 år. Vi samlar inte medvetet in eller lagrar personuppgifter från barn.

## Domsrätt {#jurisdiction}

Den här integritetspolicyn regleras av tysk lag. Alla tvister ska omfattas av domstolarnas i Berlin, Tyskland, exklusiva domsrätt.

## Ändringar av den här policyn {#changes-to-this-policy}

Vi uppdaterar den här policyn när Appen ändrar hur den hanterar data. Datumet ”Senast uppdaterad” överst visar när den senast ändrades. När en ändring är betydande (till exempel en ny typ av data eller en ny tjänsteleverantör) meddelar vi dig i Appen eller via e-post innan den träder i kraft. Tidigare versioner finns tillgängliga på begäran på [admin@cadence.day](mailto:admin@cadence.day).

**Vad som ändrades den 26.12.2026, för version 0.15.0:** den här versionen lägger till prenumeration på Cadence Pro på webben, via RevenueCats kassa, med Stripe som ny tjänsteleverantör som behandlar betalningen, och vad var och en får, inklusive e-postadressen och rabattkoden du anger; och anslutna AI-appar: vad de kan och inte kan läsa, de namn du kan dela och att de sparas som läsbar text, inloggning via Clerk, AI-leverantören, Expos hosting (på Cloudflare) som ny part som för vidare begäranden, åtkomstloggen och dess 90 dagar, pausa, koppla bort, export och radering; och supportnotiser, som du slår på själv: pushadressen vi då sparar, Expos pushtjänst och Apple Push Notification service som sättet de skickas på, och när adressen raderas. Avsnittet om notiser säger inte längre att Appen inte begär någon pushtoken. Version 0.14.0 släpptes inte: det som posten nedan beskriver för den kommer i version 0.15.0, och den här policyn säger nu genomgående ”från version 0.15.0”.

**Vad som ändrades den 26.12.2026:** den här versionen lägger till e-post: ett välkomstmejl för nya konton, marknadsföringsmejl som du bara får om du anmäler dig, den registrering vi sparar av ditt val, och Resend som ny tjänsteleverantör som levererar dessa mejl.

**Vad som ändrades den 25.12.2026, för version 0.14.0:** den här versionen lägger till prenumerationen Cadence Pro, med RevenueCat som ny tjänsteleverantör och vad den tar emot, supportåtkomst, som du tillåter för begränsad tid, och supportrapporter, som du skickar själv. Inget av detta gäller i tidigare versioner av Appen.

**Vad som också ändrades den 25.12.2026:** den här versionen lägger till GitHub, Spotify och Strava, som du kan ansluta från nästa version av Appen, och säger mer om Linear: vad den läser, hur inloggningen fungerar och vad varje tjänst får veta. Det som Appen läser från de här tjänsterna visas för dig, lagras aldrig och skickas aldrig till oss. Att ansluta dem är valfritt.

**Vad som ändrades den 15.12.2026:** den här versionen lägger till tilläggen Kalender, Plats och Apple Hälsa så som de levereras i Cadence 0.12.0 (Plats läser nu din position en gång när du loggar en timme, enbart När appen används, Apple Hälsa läser de angivna typerna, plats- och hälsohistorik är undantagna från säkerhetskopior), bilder i anteckningar, deras kryptering och deras plats i din export och i radering av konto, att använda Cadence utan konto, inloggning med en kod som skickas per e-post och med Google, användningsanalys via PostHog beskriven så som den körs, kraschrapporter via Sentry och en export som skapas på din iPhone och inkluderar dina bilder.

**Vad som ändrades den 14.11.2026:** den här versionen beskriver lokal lagring och Molnsynk, Plats och Apple Hälsa, kamera- och fotoåtkomst, PostHog, Sentry och Expo, vilka data som är end-to-end-krypterade, radering av konto, de rättsliga grunder vi stöder oss på och internationella överföringar av data, och tar bort RevenueCat, som Appen inte använde vid den tidpunkten.

</div>
