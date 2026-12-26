<div class="legal-bg">

# Privatlivspolitik for Cadence, appen til visuel tidsregistrering {#privacy-policy-for-cadence-visual-time-tracking-app}

_Ikrafttrædelsesdato: 24.12.2026_

_Senest opdateret: 26.12.2026_

Cadence (“vi”, “vores” eller “os”) forpligter sig til at beskytte dit privatliv. Denne privatlivspolitik beskriver, hvilke oplysninger Cadence-appen (“appen”, som distribueres via Apple App Store) og Cadence-webappen indsamler, hvor de gemmes, hvem der behandler dem, og hvilke valgmuligheder du har. Vi har en forsigtig tilgang: Vi indsamler kun det, appen har brug for for at fungere og for at kunne forbedres.

## Resumé {#summary}

- Dine tidsblokke, aktiviteter, noter og trackere gemmes **på din iPhone**. Kopiering af dem til din Cadence-konto (“Synkronisering i skyen”) er **slået fra som standard**, og du kan til enhver tid slå den til eller fra.
- Du kan bruge appen **uden en konto**. Med en konto bruger din indlogning, din konto og dine krypteringsnøgler vores servere, også når Synkronisering i skyen er slået fra.
- **Aktivitetsnavne, notetekst og billeder i noter krypteres på din enhed**, før de gemmes eller uploades. Andre data, som f.eks. de tidspunkter, du registrerer, er ikke end-to-end-krypteret.
- **Kalender, Lokation og Apple Sundhed er valgfrie udvidelser.** Det, de læser, bliver på din iPhone og **uploades aldrig** til os.
- **Du kan forbinde GitHub, Linear, Spotify eller Strava, hvis du vil.** Din iPhone læser så direkte fra din konto dér. Cadence kan ikke ændre noget i den, og det, der læses, **vises for dig, gemmes aldrig og sendes aldrig til os**.
- **Hvis du abonnerer på Cadence Pro**, står Apple for betalingen i iPhone-appen. I webappen står Stripe for den gennem RevenueCats checkout. Vi modtager aldrig dine kortoplysninger. RevenueCat fortæller appen, om dit abonnement er aktivt.
- **Du kan forbinde en AI-app**, for eksempel Claude, ChatGPT eller Cursor, og spørge den om den tid, du registrerer. Den kan kun læse, kun det, du tillader den at se, og **aldrig dine noter eller dine krypterede aktivitetsnavne**. Du kan pause eller afbryde den når som helst.
- **Vores support kan kun se en begrænset visning af din konto, hvis du tillader det**, i et begrænset tidsrum, og aldrig dine aktivitetsnavne eller noter.
- **Med en konto får du én velkomst-e-mail. Vi sender dig kun guider, videoer eller journalartikler, hvis du tilmelder dig**, og du kan til enhver tid afmelde dig. Resend leverer disse e-mails.
- Vi bruger et lille antal tjenesteudbydere (angivet nedenfor). Vi sælger ikke dine data, deler dem ikke til reklamer og sporer dig ikke på tværs af andre apps og websteder.

## Hvor dine data gemmes {#where-your-data-is-stored}

### På din iPhone {#on-your-iphone}

Appen opbevarer dine data i en database på din iPhone. Det omfatter dine aktiviteter, tidsblokke (de timer, du registrerer), noter, trackere og trackerposter. Ligesom andre appdata på din iPhone er denne database med i din iPhones egne sikkerhedskopier (for eksempel iCloud-sikkerhedskopi, hvis du bruger den), som Apple administrerer under din Apple-konto.

Hvis du slår dem til, opbevares din **lokationshistorik og dine sundhedsmålinger** i en separat database på din iPhone, der er **holdt uden for iCloud og enhedens sikkerhedskopier**. En ny eller gendannet iPhone starter derfor uden dem, medmindre du selv flytter dem med **Eksporter alle udvidelsesdata** (se “Dine rettigheder og valg”).

### Brug af Cadence uden en konto {#using-cadence-without-an-account}

Du kan vælge **Fortsæt uden konto**, når du starter appen. Dine data bliver så kun på din iPhone: Intet, du registrerer, sendes til vores servere, og der er ingen indlogning. Hvis du mister eller sletter din iPhone, kan vi ikke gendanne disse data. Udvidelserne kræver en konto. Nedbrudsrapporter, produktanalyse og ydelsesmålinger (beskrevet nedenfor) gælder også uden en konto; de indeholder aldrig det indhold, du registrerer. Du kan oprette en konto senere i Indstillinger.

### I din Cadence-konto (Synkronisering i skyen) {#in-your-cadence-account-cloud-sync}

**Synkronisering i skyen** (Indstillinger > Generelt) afgør, om dine aktiviteter, tidsblokke, noter, billeder i noter, trackere og trackerposter også kopieres til din Cadence-konto på vores servere.

- **Fra (standarden, “lokal tilstand”).** Disse data bliver på din iPhone. De uploades ikke. Din konto, din indlogning og dine krypteringsnøgler bruger stadig vores servere (se nedenfor). Nogle indsigter, der beregnes på vores servere, kræver, at Synkronisering i skyen er slået til.
- **Når du slår den til.** Før noget uploades, beder appen dig om at bekræfte. Derefter uploader den alt, hvad du registrerede, mens synkroniseringen var slået fra, og kopierer din kontos eksisterende historik over på din iPhone. En skærm med “Synkroniserer dine data” viser forløbet. Bagefter uploades nye ændringer i baggrunden.
- **Når du slår den fra igen.** Synkroniseringen stopper. Intet slettes, hverken på din iPhone eller i din konto: Det, der allerede er uploadet, bliver i din konto, indtil du sletter det eller sletter din konto.
- **Brug af webappen.** Cadence-webappen viser kun data, der ligger i din Cadence-konto. Hvis du logger ind på webappen med den samme konto, slår appen Synkronisering i skyen til og fortæller dig det. Du kan slå den fra igen under Indstillinger > Generelt; webappen modtager så ikke længere nye data fra din iPhone.
- **Flere enheder.** Synkronisering i skyen er stadig ved at blive færdigudviklet. Du bør endnu ikke regne med, at den holder flere enheder helt ajour; hvis du redigerer de samme data på to enheder, kan det ske, at den ene ændring ikke vises på den anden.

### Data, der altid går til vores servere, når du har en konto {#data-that-always-goes-to-our-servers-when-you-have-an-account}

Selv i lokal tilstand bruger appen vores servere til:

- indlogning og administration af din konto (via Clerk, se nedenfor);
- dine **offentlige** krypteringsnøgler, som andre enheder, du tilknytter, har brug for for at kunne læse dine krypterede data (private nøgler forlader aldrig dine enheder);
- tilknytning af en ny enhed til dine krypteringsnøgler (vi kan ikke læse nøglerne);
- anmodninger om sletning af kontoen;
- fra version 0.15.0 din Cadence Pro-status samt supportadgang eller en supportrapport, hvis du tillader eller sender en (se nedenfor);
- velkomst-e-mailen, dine e-mailvalg og de e-mails, du tilmelder dig (se “E-mail fra os” nedenfor);
- fra version 0.15.0 de AI-apps, du forbinder, hvis du forbinder en (se nedenfor);
- fra version 0.15.0 din iPhones push-adresse, hvis du slår supportnotifikationer til (se “Notifikationer”).

## Oplysninger, vi indsamler {#information-we-collect}

### Kontooplysninger {#account-information}

Når du opretter en konto, behandler vores godkendelsesudbyder Clerk din e-mailadresse, dit navn (hvis du angiver et, eller det kommer fra Apple eller Google, når du logger ind med dem), dit brugernavn, dit profilbillede (hvis du tilføjer et, eller det, Google leverer, når du logger ind med Google) og identifikatoren for den Apple- eller Google-konto, du logger ind med. Du kan logge ind med **Log ind med Apple**, **Log ind med Google** eller **din e-mailadresse**: Vi sender dig en engangskode på e-mail til indlogning (konti, der allerede har en adgangskode, kan også bruge den). Med Log ind med Apple kan du skjule din e-mailadresse for os. Vi modtager ikke din Apple- eller Google-adgangskode. Vi gemmer også små kontoindstillinger hos Clerk, som f.eks. om du er færdig med onboarding, hvilken appversion du senest brugte, og om du bruger webappen.

**E-mail fra os**

Dette gælder, hvis du har en konto.

- **Velkomst-e-mail.** En ny konto får én velkomst-e-mail med et link til en kort introduktionsvideo, de første trin og et link til dine e-mailvalg. Det er en servicebesked om din konto og indeholder ingen reklame, så du behøver ikke tilmelde dig for at modtage den.
- **Reklame-e-mails, kun hvis du tilmelder dig.** Der er to emner, **Guider og videoer** og **Journal** (nye artikler). Begge er slået fra, medmindre du slår dem til: med et felt ved oprettelsen, som ikke er afkrydset på forhånd, med kontakterne i Indstillinger eller på siden med e-mailindstillinger, som vores e-mails linker til.
- **Afmelding.** Hver reklame-e-mail har et afmeldingslink med ét klik. Du kan også slå et emne fra i Indstillinger eller på indstillingssiden eller bede os om det på [admin@cadence.day](mailto:admin@cadence.day).
- **Registrering af dit valg.** Som bevis på, hvad du har accepteret, gemmer vi på vores servere sammen med din konto dit nuværende valg for hvert emne og en historik over hver tilmelding og afmelding med dato og sted, hvor du gjorde det. Vi gemmer også, hvilke e-mails vi har sat i kø eller sendt til dig, og hvornår, så du ikke får den samme to gange.
- **Links.** Indstillings- og afmeldingslinkene indeholder en tilfældig kode, der er lavet til din konto. Det er hverken din e-mailadresse eller din kontoidentifikator.
- **Levering.** **Resend** leverer disse e-mails for os. Den modtager din e-mailadresse og selve e-mailen, herunder disse links, og fører logfiler over leveringen. Resend gemmer disse data i USA ([Resend og GDPR](https://resend.com/security/gdpr)).

### Dit tidsregistreringsindhold {#your-time-tracking-content}

- **Aktiviteter**: navn, farve og rækkefølge. **Aktivitetsnavne krypteres på din enhed.**
- **Tidsblokke**: start- og sluttidspunktet for hver registreret time og hvilken aktivitet, den hører til. Disse er **ikke** end-to-end-krypterede.
- **Noter**: **notetekst krypteres på din enhed.** Det tidspunkt, en note hører til, er ikke krypteret.
- **Billeder i noter** (op til fire pr. note, valgt fra dit fotobibliotek): **krypteres på din enhed, før de forlader den**, med en nøgle, som kun dine tilknyttede enheder har. Lokations- og kameraoplysningerne, der ligger i et foto, fjernes først. Appen uploader den krypterede fil til et privat lagerområde i din Cadence-konto, kun når Synkronisering i skyen er slået til; vi kan ikke åbne den. Det, vi kan se, er tekniske oplysninger: filstørrelserne, billedets bredde og højde, dets placering i noten og hvornår det blev tilføjet. Billedets beskrivelse (alternativ tekst) krypteres på samme måde som notetekst.
- **Trackere og trackerposter**, herunder moduler (for eksempel humør eller energi) og øjeblikke (for eksempel en filmtitel, en bedømmelse og det, du skrev om den): **ikke** end-to-end-krypterede.

Dette indhold bliver på din iPhone, medmindre Synkronisering i skyen er slået til (eller du bruger webappen, som læser det fra din konto).

### Cadence Pro-abonnement {#cadence-pro-subscription}

Dette gælder fra version 0.15.0 af appen. Du kan abonnere i iPhone-appen eller i Cadence-webappen.

- **I iPhone-appen sælger Apple** abonnementet og står for betalingen i henhold til din aftale med Apple. Vi modtager ikke dine kort- eller bankoplysninger.
- **I webappen sælger vi selv abonnementet** (Cadence er sælger, også kaldet merchant of record) gennem en checkout fra **RevenueCat**, som bruger **Stripe** til at behandle betalingen. Checkout beder om din e-mailadresse, dine betalingsoplysninger og de faktureringsadresseoplysninger, der skal bruges til at beregne moms; den udfylder dit land ud fra din IP-adresse, og du kan ændre det. **Stripe** behandler dine betalingsoplysninger. Hverken vi eller RevenueCat modtager dit kortnummer. RevenueCat bruger den e-mailadresse, du indtaster, til at sende dig kvitteringer og e-mails om dit abonnement, for eksempel bekræftelse, fornyelser og betalingsproblemer, hver med et link til at administrere det. Hvis du indtaster en rabatkode, modtager RevenueCat koden og anvender den. Stripe bruger også betalingsoplysninger til at forebygge svindel i henhold til sin egen privatlivspolitik.
- **RevenueCat** fortæller appen og vores servere, om Cadence Pro er aktivt. Den modtager din **Cadence-kontoidentifikator** og dine **købsoplysninger** fra Apple eller fra sin egen checkout på nettet: produktet, prisen, valutaen og landet, en eventuel rabatkode, datoerne for køb, fornyelse, udløb, opsigelse eller refusion samt om du er i en gratis prøveperiode. Som ved enhver internetforbindelse modtager den også din IP-adresse og tekniske oplysninger som app- og operativsystemversioner. Når du er logget ind uden et aktivt abonnement, spørger appen stadig RevenueCat, om der findes et køb, så RevenueCat modtager også da din kontoidentifikator.
- Vi sender **ikke** RevenueCat dit navn, din e-mailadresse eller noget af det, du registrerer i Cadence, og vi bruger den ikke til reklamer. På nettet indtaster du selv din e-mailadresse i RevenueCats checkout.
- **På vores servere** opbevarer vi sammen med din kontoidentifikator dit abonnements tilstand: produktet, butikken, om det er aktivt, en prøveperiode, fornyes eller opsagt, de tilhørende datoer og linket til at administrere det. Vi opbevarer også de beskeder, RevenueCat sender os om ændringer i det. De indeholder ikke prisen.
- Hvis du bruger appen uden en konto, kan du ikke abonnere, og appen kontakter ikke RevenueCat.

### Supportadgang og supportrapporter (valgfrit) {#support-access-and-support-reports-optional}

Dette gælder fra version 0.15.0 af appen og kun, hvis du har en konto. Det er der, så vi kan hjælpe dig med et problem.

**Supportadgang.** Vores support kan bede om at se din konto med en begrundelse som f.eks. synkronisering eller manglende navne. Anmodningen vises i appen. **Intet vises for support, medmindre du tillader det.**

- **Hvor længe:** 1 time. Du kan forlænge det til 4 eller 24 timer, regnet fra det tidspunkt, du gav tilladelsen, og du kan til enhver tid stoppe det under **Indstillinger > Hjælp > Adgang for support**. Derefter skal support bede om adgang igen.
- **Hvad support kan se**, ud fra de data, der ligger i din Cadence-konto: dine aktiviteters farver, ikoner, rækkefølge og status; de tidspunkter, du har registreret de seneste 14 dage, og hvilken aktivitet de hører til; om hvert aktivitetsnavn er krypteret, ukrypteret eller tomt; og tekniske oplysninger, som f.eks. hvor mange noter, modulposter og tilknyttede enheder du har, hvilke indbyggede moduler du bruger, om du har Cadence Pro, og hvornår der sidst kom data. Hvis du har sendt en supportrapport, kan de også se den.
- **Hvad support ikke kan se:** aktivitetsnavne, notetekst, billeder, det, du har indtastet i moduler og øjeblikke, navnene på moduler, du selv har lavet, og dine krypteringsnøgler. Visningen er **skrivebeskyttet**: Support kan ikke ændre noget.
- **Hvad du selv kan kontrollere:** Appen viser tidligere anmodninger og hver gang, support har åbnet noget.

**Supportrapporter.** Du kan selv sende en rapport under **Indstillinger > Hjælp**. Appen viser dig hele rapporten, før du sender den. Den indeholder appversionen, operativsystemet, sproget og tidszonen, tilstanden for Synkronisering i skyen, om denne enhed har krypteringsnøgler, om hvert aktivitetsnavn var synligt, tomt eller ulæseligt (aldrig selve navnet) og de seneste fejlmeddelelser. Appen fjerner aktivitetsnavne fra fejlmeddelelser, men læs dem gerne igennem, før du sender. Når du sender rapporten, kan support åbne den uden en særskilt anmodning.

### Udvidelser: Kalender, Lokation og Apple Sundhed (valgfrit) {#extensions-calendar-location-and-apple-health-optional}

Udvidelser tilføjer oplysninger ved siden af de timer, du registrerer. Hver enkelt er **slået fra, indtil du slår den til** under **Indstillinger > Udvidelser**, kræver en konto, og iOS beder om din tilladelse første gang. Hver udvidelses side i Indstillinger viser, hvad den kan læse, hvor dens data opbevares, og hvordan du sletter dem. Det, de tre indbyggede udvidelser læser, bliver på din iPhone og **uploades aldrig** til vores servere; det er ikke en del af Synkronisering i skyen.

#### Kalender {#calendar}

- Appen **læser** begivenhederne i de kalendere, der ligger på din iPhone (titel, start- og sluttidspunkt og kalenderens farve), for at vise dem ved siden af den time, du åbner, og i dagens program.
- Begivenhederne læses direkte fra din iPhone, hver gang de vises, og opbevares kun i hukommelsen. De **gemmes, synkroniseres eller uploades aldrig** af appen, og appen opretter, ændrer eller sletter aldrig kalenderbegivenheder. Den har ikke adgang til Påmindelser.
- Slå den fra under Indstillinger > Udvidelser > Kalender, og træk adgangen tilbage i iOS Indstillinger > Anonymitet og sikkerhed > Kalendere.

#### Lokation {#location}

- Appen beder kun om lokationsadgang **Mens appen er i brug**. Den beder aldrig om “Altid”-adgang og registrerer ikke din placering i baggrunden.
- Når du registrerer en time, læser appen din aktuelle position **én gang**, med omtrentlig præcision (cirka 100 meter, ikke til navigation; iOS’ kontakt “Præcis placering” respekteres), og gemmer den som stedet for den time, så appen kan vise på et kort, hvor dine timer fandt sted.
- **Lokationshistorikken gemmes kun på din iPhone**, i den database, der er holdt uden for sikkerhedskopier. Den **uploades aldrig** til vores servere. Selve kortet tegnes på din iPhone med Apple Kort.
- Når du slår Lokation fra, stopper registreringen, og historikken bevares. **Indstillinger > Udvidelser > Lokation > Slet lokationshistorik** sletter den. Lokationshistorikken opbevares, indtil du sletter den eller sletter appen.

#### Apple Sundhed {#apple-health}

- Appen **læser** disse typer fra Apple Sundhed som timetotaler: puls, hvilepuls, pulsvariabilitet, skridt, gang- og løbedistance, cykeldistance, etager, træningsminutter, stå-timer, aktiv energi, søvn, træningspas og mindful-minutter. Du vælger selv hvilke i iOS’ tilladelsesark. Den læser intet andet og ingen kliniske sundhedsjournaler.
- **Den skriver aldrig noget til Apple Sundhed.** iOS kræver, at appen indeholder en beskrivelse af skrivning til Sundhed, fordi appen har HealthKit-rettigheden, men appen bruger den ikke.
- **Sundhedsdata gemmes kun på din iPhone**, i den database, der er holdt uden for sikkerhedskopier. De **uploades aldrig** til vores servere og er ikke en del af Synkronisering i skyen.
- Sundhedsdata **bruges ikke til reklamer, markedsføring eller datamining, sælges ikke, deles ikke med nogen tredjepart** og bruges ikke til andet end at vise dem for dig i appen.
- **Indstillinger > Udvidelser > Sundhed > Slet sundhedshistorik** sletter dem. Du kan også til enhver tid trække adgangen tilbage i Sundhed-appen (Deling > Apps > Cadence). Sundhedsmålinger opbevares, indtil du sletter dem eller sletter appen.

### Tilsluttede tjenester: GitHub, Linear, Spotify og Strava (valgfrit) {#connected-services-github-linear-spotify-and-strava-optional}

Disse udvidelser viser det, du har lavet i en anden tjeneste, ved siden af de timer, du registrerer. De virker kun, efter du har **forbundet din egen konto** under **Indstillinger > Udvidelser**, på tjenestens egen indloggingsside. De findes kun i iPhone-appen.

| Tjeneste | Hvad appen læser | Hvad det bruges til |
| --- | --- | --- |
| **GitHub** | Din kontoidentifikator og dit navn; dine commits (identifikator, titel og tidspunkt); pull requests, du har oprettet, flettet eller gennemgået (nummer, titel, link og tidspunkter); og deres repository og organisation, herunder om repositoryet er privat. **Aldrig din kode.** | Commits og pull requests i en time |
| **Linear** | Issues, der er tildelt dig: identifikator, titel, link, hvornår de blev påbegyndt og afsluttet, point og navnene på projektet og teamet | De issues, du påbegyndte eller afsluttede i en time eller en dag |
| **Spotify** | De numre, du senest har afspillet (op til 50): titel, kunstner, link, længde og hvornår du afspillede dem | Den musik, du lyttede til i en time |
| **Strava** | Dine aktiviteter omkring den time, du åbner: navn, sport, starttidspunkt, bevægelsestid og distance. **Ikke dine ruter eller din puls.** | De aktiviteter, du påbegyndte i en time |

- **Kun læsning.** Appen kan ikke oprette, ændre eller slette noget i disse tjenester.
- **Tilladelsen kan være bredere end det, appen læser.** GitHubs tilladelse til commits omfatter også filerne i de repositories, du vælger, og Linears omfatter alt, hvad du kan læse dér. Appen beder kun disse tjenester om det, tabellen angiver.
- **Gemmes ikke.** Appen læser disse oplysninger, når den viser dem for dig. Den holder dem i din iPhones hukommelse, mens de er på skærmen og i op til to minutter, så den ikke skal spørge to gange, og gemmer dem aldrig. De er ikke en del af Synkronisering i skyen, eksporter, analyse eller nedbrudsrapporter, og vi modtager dem aldrig.
- **Din indlogning** til hver tjeneste opbevares i din iPhones sikre lager (Nøglering), kun på den iPhone og ikke i sikkerhedskopier. Til **Spotify og Strava** bruger du en app, som du selv registrerer hos dem. Dens Client ID og, for Strava, dens Client Secret opbevares det samme sted og sendes kun til den pågældende tjeneste.
- **Indlogning til GitHub og Linear går gennem vores server.** Disse tjenester kræver en hemmelighed, som ikke kan opbevares i en app. Vores server videregiver din indlogning til tjenesten og tilbage til din iPhone, når du forbinder, når indloggingen fornyes, og når du afbryder forbindelsen. Den gemmer den ikke og skriver den ikke i sine logfiler, som kun noterer, hvilken tjeneste det var, og om trinnet lykkedes. Vi bruger den ikke til at læse din konto. Indlogning til Spotify og Strava går ikke gennem vores server.
- **Hvad tjenesten får at vide.** Din iPhone kontakter tjenesten direkte, så tjenesten modtager din IP-adresse og kan se, hvilken app der beder om hvad. Den behandler dette og din konto i overensstemmelse med sin egen privatlivspolitik: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Afbrydelse af forbindelsen.** **Indstillinger > Udvidelser**, derefter tjenesten, derefter **Afbryd** sletter indloggingen fra din iPhone. For GitHub, Linear og Strava beder appen også tjenesten om at annullere den. Spotify tilbyder ingen måde at gøre det på fra appen, så du kan også fjerne adgangen i din Spotify-konto. **Afbryd og slet data** sletter også det Client ID og den Client Secret, du har indtastet. Hvis du logger ud af Cadence, slettes alt dette fra din iPhone, og det samme sker, hvis du sletter din konto.

### Forbundne AI-apps (valgfrit) {#connected-ai-apps-optional}

Dette gælder fra version 0.15.0 af appen. Du kan forbinde en AI-app, for eksempel Claude, ChatGPT eller Cursor, til din Cadence-konto og spørge den om den tid, du har registreret. I AI-appen tilføjer du en connector med adressen `https://app.cadence.day/mcp` og logger ind med din Cadence-konto. Kun AI-apps på Cadences liste kan forbindes. Du administrerer dem under **Indstillinger > Privatliv > Forbundne AI-apps** i iPhone-appen og i webappen.

En AI-app læser det, der ligger i din Cadence-konto på vores servere, så Synkronisering i skyen skal være slået til. Det, du registrerer, mens Synkronisering i skyen er slået fra, bliver på din iPhone, og ingen AI-app kan læse det.

- **Indlogning.** Du logger ind via Clerk, vores godkendelsesudbyder, med OAuth. AI-appen modtager et adgangstoken til din Cadence-konto, aldrig din adgangskode. Vores server kontrollerer tokenet hos Clerk ved hver anmodning.
- **Hvad en AI-app kan læse.** Du vælger det for hver app for sig på appens skærm:
  - **Registreret tid** (slået til, når du forbinder): hvornår hver af dine tidsintervaller starter og slutter, med en kode i stedet for aktivitetens navn, og totaler beregnet ud fra dem.
  - **Aktiviteter** (slået til, når du forbinder): hver aktivitets farve og ikon og om den er arkiveret, med den samme kode.
  - **Aktivitetsnavne** (slået fra, indtil du slår dem til): kun de navne, du vælger at dele, ét for ét, og som du kan omformulere til AI-appen. **Et delt navn er ikke end-to-end-krypteret.** Det sendes til Cadence og opbevares på vores servere som læsbar tekst, og alle forbundne AI-apps, der må se navne, kan læse det. Det slettes fra vores servere, så snart ingen forbundet app må se navne.
  - **Hvor langt tilbage:** de seneste 30 dage, 90 dage (standard), 1 år eller alt.
- **Hvad en AI-app aldrig kan læse:** dine noter, billeder i noter, moduler og øjeblikke, de aktivitetsnavne, du ikke deler (de forbliver krypterede), dine kontooplysninger og dine krypteringsnøgler. Den kan kun læse: den kan ikke oprette, ændre eller slette noget i Cadence.
- **AI-udbyderen.** Det, Cadence returnerer til en AI-app, modtages af den virksomhed, der driver appen, i henhold til din aftale med den virksomhed og dens privatlivspolitik, ikke vores. AI-appen kan have andre værktøjer, der kan give det videre, den læser, og det kan vi ikke forhindre. Når du pauser eller afbryder en app, slettes det, den allerede har modtaget, ikke.
- **Expos hosting videresender anmodningerne.** Vores adresse `app.cadence.day` hostes af Expo, hvis hosting kører på Cloudflare. Hver anmodning fra en AI-app, med dens adgangstoken og den IP-adresse, den kommer fra, passerer gennem Expos hosting til vores server hos Supabase, og svaret går tilbage samme vej. Vores kode dér gemmer intet og logger intet om anmodningen eller svaret. Expo kan registrere tekniske oplysninger om hver anmodning, for eksempel tidspunkt og adresse, i henhold til sin egen privatlivspolitik.
- **Adgangsloggen.** For hver anmodning, en AI-app sender, gemmer vi tidspunktet, hvilken app det var, hvad den bad om (for eksempel “læs din registrerede tid”), hvor mange resultater den fik, og om den blev tilladt eller afvist og hvorfor. Vi gemmer aldrig de spørgsmål, du stiller AI-appen, anmodningens detaljer eller svarene. Du kan se hver apps seneste 20 anmodninger på dens skærm. **Adgangsloggen slettes efter 90 dage.**
- **Det, vi gemmer om hver forbindelse:** appens navn og webadresse, hvad du tillader den at se og hvor langt tilbage, om den er aktiv, pauset eller afbrudt, og hvornår du forbandt den og senest brugte den. Vi gemmer det, indtil du sletter din konto. Vores servers tekniske log noterer typen af anmodning, om den blev tilladt, og hvor lang tid den tog, aldrig hvem der spurgte, hvilken app det var, eller hvad der blev spurgt om eller svaret.
- **Pause og afbrydelse.** **Tillad AI-apps at læse mine data** pauser alle apps på én gang. På hver apps skærm kan du slå fra, hvad den må se, pause den eller afbryde den. En ændring gælder fra appens næste anmodning. En afbrudt app afvises, selv hvis den logger ind igen, indtil du tillader den igen, og den ser derefter ingen aktivitetsnavne, før du slår dem til igen. En app, der ikke bruges i 90 dage, pauses automatisk. Når du afbryder en app, blokeres den i Cadence med det samme; du kan også fjerne Cadence i AI-appens egne indstillinger.

### Kamera og fotos {#camera-and-photos}

- **Kamera**: til at scanne QR-koden, når du tilknytter en ny enhed til dine krypteringsnøgler, og til at tage et profilbillede, hvis du vælger det.
- **Fotobibliotek**: til at vælge et profilbillede og til at føje billeder til dine noter. Appen læser kun de billeder, du vælger; den gemmer ikke noget i dit fotobibliotek.

Appen har ikke adgang til dine kontakter eller din mikrofon og optager ikke lyd.

### Notifikationer {#notifications}

Den valgfrie daglige påmindelse planlægges på din iPhone. Den bruger ikke push-notifikationer.

**Supportnotifikationer (valgfrit).** Dette gælder fra version 0.15.0 af iPhone-appen og kun, hvis du har en konto. Du kan bede om at få besked, når vores support beder om at se din konto: slå **Giv mig besked, når support spørger** til under **Indstillinger > Hjælp > Adgang for support** eller lige efter, du har sendt en supportrapport, og tillad notifikationer, når iOS spørger. Først da får appen en push-adresse til denne iPhone og gemmer den på vores servere sammen med din kontoidentifikator og en tilfældig identifikator, som appen opretter til denne iPhone (ikke Apples identifikator for din enhed).

- **Hvordan den sendes.** Når support beder om at se din konto, sender vores server notifikationen “Cadence support has a question for you” gennem **Expos push-tjeneste**, som giver den videre til **Apple Push Notification service**, som leverer den til din iPhone. De modtager push-adressen og den sætning. Notifikationen siger aldrig, hvad anmodningen handler om, og indeholder intet af det, du registrerer. Du får højst én for hver anmodning. Når du trykker på den, åbner den anmodningen i appen; den tillader aldrig noget af sig selv.
- **Slå den fra.** Hvis du slår den fra, logger ud eller sletter din konto, fjernes push-adressen fra vores servere, og appen beder også iOS om ikke at sende flere push-notifikationer til den. Det andet trin virker uden forbindelse, så du får ikke flere notifikationer, selv hvis vores server ikke kan nås.
- **Hvis vores server ikke svarer, når du logger ud.** Appen venter op til 4 sekunder. Hvis vores server ikke har svaret inden da, får du stadig ingen flere notifikationer, men push-adressen kan blive på vores servere, indtil du åbner appen på denne iPhone med den samme konto igen, en anden konto slår supportnotifikationer til på denne iPhone, Expo melder adressen som ugyldig, eller der er gået 120 dage. Til det nye forsøg gemmer appen kun din kontoidentifikator på iPhonen, aldrig din indlogning.
- **Udløb.** En push-adresse, som appen ikke har bekræftet i 120 dage, slettes. En konto beholder højst push-adresser til 10 iPhones; de, der ikke er set længst, slettes først.

### Produktanalyse (PostHog) {#product-analytics-posthog}

For at forstå, hvordan appen bruges, og for at forbedre den, sender iPhone-appen brugshændelser til PostHog, hver gang den kører, med eller uden en konto: for eksempel at appen blev installeret, opdateret, åbnet eller flyttet til baggrunden, og hvilke skærme der blev vist, sammen med enheds- og appoplysninger (enhedsmodel, operativsystem og version, appversion, sprog og en tilfældig identifikator, som PostHog opretter på din enhed). Denne tilfældige identifikator er **ikke knyttet til din konto eller din identitet**: Appen fortæller aldrig PostHog, hvem du er, og hændelserne bruges ikke til at spore dig på tværs af andre virksomheders apps eller websteder eller til reklamer. Appen sender ikke dit navn, din e-mailadresse, din Cadence-kontoidentifikator, aktivitetsnavne, noter, billeder, kalenderbegivenheder, lokation, sundhedsdata eller noget indhold, du registrerer, og den optager ikke din skærm. Links, der åbner appen, fratages deres private dele, før en hændelse sendes. Disse analyser bruges ikke i webappen. Vi bruger PostHogs EU-sky, som gemmer disse data i EU (Frankfurt, Tyskland).

### Nedbrudsrapporter og diagnostik (Sentry) {#crash-reports-and-diagnostics-sentry}

Når appen går ned eller støder på en fejl, herunder en fejl ved kryptering eller dekryptering af dine data, sender den en rapport til Sentry, så vi kan rette problemet. En rapport indeholder tekniske oplysninger: fejltypen og fejlmeddelelsen, hvor i appens kode det skete, app- og operativsystemversionerne og enhedsmodellen samt en kort liste over appens seneste tekniske trin. Før en rapport forlader din iPhone, fjerner appen e-mailadresser, konto- og postidentifikatorer, indloggingstokens, krypterede data og felter som notetekst, navne, titler og lokationer. Rapporter indeholder **aldrig** dine krypteringsnøgler, skærmbilleder af appen eller det indhold, du registrerer, og de er ikke knyttet til din konto.

### Appens ydeevne (Expo) {#app-performance-expo}

Appen sender ydelsesmålinger til Expo, den platform, den er bygget på: for eksempel hvor lang tid appen er om at starte og at vise en skærm, med skærmens navn, enhedsmodel, operativsystem og appversion. Disse målinger indeholder ikke dit indhold.

## Sådan bruger vi dine oplysninger {#how-we-use-your-information}

Vi bruger dine oplysninger til at:

- levere appen og din konto, herunder indlogning, Synkronisering i skyen, webappen og tilknytning af enheder;
- vise dine aktiviteter, din tid, noter, billeder, trackere, indsigter og, hvis du slår dem til, dine kalenderbegivenheder, dit kort, dine sundhedsmålinger og oplysninger fra de tjenester, du forbinder;
- levere Cadence Pro, hvis du abonnerer, i appen eller på nettet, og anvende grænserne for den gratis plan;
- besvare de AI-apps, du forbinder, kun med det, du tillader dem at se, og vise dig, hvad de har spurgt om;
- hjælpe dig, når du kontakter support, med den adgang, du tillader, eller den rapport, du sender;
- sende dig velkomst-e-mailen og, hvis du tilmelder dig, guider, videoer og journalartikler;
- finde og rette problemer og forbedre appen.

Vi sælger, udlejer eller deler ikke dine personoplysninger med andre til deres reklame- eller markedsføringsformål, og vi sporer dig ikke på tværs af andre virksomheders apps eller websteder. Resend sender vores egen e-mail på vores vegne som vores tjenesteudbyder. Vi kan kun videregive data, når det er lovpligtigt (for eksempel for at efterkomme en gyldig retskendelse).

## Retsgrundlag {#legal-bases}

I henhold til EU’s generelle forordning om databeskyttelse (GDPR) bygger vi på disse retsgrundlag:

- **For at levere den tjeneste, du har tilmeldt dig (opfyldelse af en kontrakt):** din konto og indlogning, krypteringsnøgler og tilknytning af enheder, Synkronisering i skyen, billeder i noter og webappen, Cadence Pro, betalingen for det på nettet og dets abonnementsstatus, velkomst-e-mailen, dataeksport og sletning af konto.
- **Vores legitime interesse i at holde Cadence i gang og forbedre det:** nedbrudsrapporter og diagnostik (Sentry), produktanalyse (PostHog) og ydelsesmålinger (Expo). Disse omfatter aldrig det indhold, du registrerer.
- **Dit samtykke:** Kalender, Lokation og Apple Sundhed. Du slår dem selv til, iOS beder om din tilladelse, og du kan til enhver tid trække den tilbage under Indstillinger > Udvidelser, iOS Indstillinger eller Sundhed-appen. Tilbagetrækning påvirker ikke det, der blev registreret før; brug sletningsmulighederne for at fjerne det.
- **Dit samtykke, også for tilsluttede tjenester:** GitHub, Linear, Spotify og Strava. Du forbinder hver enkelt selv og kan til enhver tid afbryde forbindelsen under Indstillinger > Udvidelser.
- **Dit samtykke, til supportadgang og supportrapporter:** Du tillader selv hver anmodning eller sender selv hver rapport. Du kan til enhver tid stoppe supportadgang under Indstillinger > Hjælp > Adgang for support. Det samme gælder supportnotifikationer: du slår dem selv til og kan til enhver tid slå dem fra under Indstillinger > Hjælp > Adgang for support.
- **Dit samtykke, til reklame-e-mails:** guider, videoer og journalartikler. Du tilmelder dig hvert emne og kan til enhver tid trække dit samtykke tilbage, som beskrevet under “E-mail fra os”. Tilbagetrækning påvirker ikke e-mails, der er sendt før.
- **Dit samtykke, til forbundne AI-apps:** du forbinder selv hver AI-app, vælger, hvad den må se, og vælger hvert aktivitetsnavn, du deler. Adgangsloggen er en del af dette, så du kan se, hvad hver app har spurgt om. Du kan til enhver tid trække dit samtykke tilbage ved at slå en type fra, pause en app, pause alle apps eller afbryde en under Indstillinger > Privatliv > Forbundne AI-apps. Tilbagetrækning påvirker ikke det, en app har modtaget før.
- **Juridiske forpligtelser:** hvor vi ved lov skal opbevare eller videregive oplysninger, herunder at kunne dokumentere, at du har givet samtykke til e-mail.

## Tjenesteudbydere {#service-providers}

Vi bruger følgende udbydere til at drive Cadence. Hver enkelt behandler kun data for at levere sin tjeneste til os, i overensstemmelse med sin egen privatlivspolitik:

- **Clerk**: indlogning og kontoadministration (e-mail, navn, brugernavn, profilbillede, Apple- eller Google-kontoidentifikator, kontoindstillinger) og fra version 0.15.0 indlogningen for de AI-apps, du forbinder, og kontrollen af deres adgangstokens. [Clerks privatlivspolitik](https://clerk.com/privacy)
- **Supabase**: vores database, fillager og serverfunktioner (din kontos synkroniserede data og krypterede billeder, når Synkronisering i skyen er slået til, offentlige krypteringsnøgler, Cadence Pro-status, supportadgang og -rapporter, e-mailvalg og afsendelse, push-adresser til supportnotifikationer, forbundne AI-apps, deres adgangslog og de navne, du deler med dem, sletning af konto). [Supabases privatlivspolitik](https://supabase.com/privacy)
- **PostHog**: produktanalyse, som beskrevet ovenfor, i dens EU-sky. [PostHogs privatlivspolitik](https://posthog.com/privacy)
- **Sentry**: nedbrudsrapporter og diagnostik, som beskrevet ovenfor. [Sentrys privatlivspolitik](https://sentry.io/privacy/)
- **Expo**: appopdateringer og ydelsesmålinger, som beskrevet ovenfor, og hosting af webappen på `app.cadence.day`, som fra version 0.15.0 også videresender anmodninger fra forbundne AI-apps til vores server. Expos hosting kører på Cloudflare. Fra version 0.15.0 sender Expos push-tjeneste også supportnotifikationer, hvis du slår dem til (din iPhones push-adresse og notifikationens sætning). [Expos privatlivspolitik](https://expo.dev/privacy)
- **RevenueCat** (fra version 0.15.0): abonnementsstatus og checkout på nettet, som beskrevet ovenfor (kontoidentifikator, købsoplysninger og på nettet din e-mailadresse og en eventuel rabatkode). [RevenueCats privatlivspolitik](https://www.revenuecat.com/privacy)
- **Stripe** (fra version 0.15.0): behandler betalingen, når du abonnerer på nettet, som beskrevet ovenfor (dine betalingsoplysninger og faktureringsadresseoplysninger). [Stripes privatlivspolitik](https://stripe.com/privacy)
- **Resend**: levering af e-mail, som beskrevet under “E-mail fra os” (din e-mailadresse og de e-mails, vi sender dig). [Resends privatlivspolitik](https://resend.com/legal/privacy-policy)
- **Apple**: App Store og køb i appen, Log ind med Apple, Apple Push Notification service (til supportnotifikationer, hvis du slår dem til), Kalender, Apple Sundhed, Apple Kort og iCloud-sikkerhedskopi, i henhold til din aftale med Apple.
- **Google**: Log ind med Google, hvis du bruger den, i henhold til din aftale med Google.

**GitHub, Linear, Spotify og Strava** er ikke vores tjenesteudbydere. Hvis du forbinder en af dem, læser din iPhone fra din konto dér, i henhold til din egen aftale med den pågældende tjeneste. Vi sender dem intet af det, du registrerer i Cadence. Vores serverfunktion til indlogning på GitHub og Linear kører hos Supabase.

**De AI-apps, du forbinder,** er heller ikke vores tjenesteudbydere. Den virksomhed, der driver hver af dem, modtager det, Cadence returnerer til den, i henhold til din egen aftale med den virksomhed.

## Internationale dataoverførsler {#international-data-transfers}

Vi tilstræber, at dine data behandles i Den Europæiske Union, som er vores hovedmarked. For eksempel gemmes vores produktanalyse i PostHogs EU-sky i Frankfurt, Tyskland. Nogle af vores udbydere har hjemsted i eller bruger infrastruktur i andre lande. Clerk, Sentry, Expo, RevenueCat, Resend og Stripe er for eksempel amerikanske virksomheder. Vi har også brugere i USA og i Asien (Singapore), så dine data kan også blive behandlet dér.

Når personoplysninger fra EU overføres uden for EU, oplyser vores udbydere i deres egen offentlige dokumentation, at de beskytter overførslen på følgende måde:

- **Clerk**: EU’s standardkontraktbestemmelser og selvcertificering under EU-U.S. Data Privacy Framework ([Clerks DPA](https://clerk.com/legal/dpa)).
- **Supabase**: EU’s standardkontraktbestemmelser ([Supabases DPA](https://supabase.com/legal/dpa)).
- **Sentry**: EU-U.S. Data Privacy Framework, med EU’s standardkontraktbestemmelser som reserve ([Sentrys DPA](https://sentry.io/legal/dpa/)).
- **Expo**: EU-U.S. Data Privacy Framework og standardkontraktbestemmelser eller andre passende mekanismer, hvor det er påkrævet ([Expos privatlivspolitik](https://expo.dev/privacy)).
- **RevenueCat**: EU’s standardkontraktbestemmelser ([RevenueCats DPA](https://www.revenuecat.com/dpa)).
- **Stripe**: EU-U.S. Data Privacy Framework ([Stripes privatlivspolitik](https://stripe.com/privacy)).
- **Resend**: EU’s standardkontraktbestemmelser og certificering under EU-U.S. Data Privacy Framework ([Resend og GDPR](https://resend.com/security/gdpr), [Resends DPA](https://resend.com/legal/dpa)).
- **PostHog**: Data gemmes i dens EU-sky ([PostHogs GDPR-vejledning](https://posthog.com/docs/privacy/gdpr-compliance)).

Hvis du forbinder GitHub, Linear, Spotify eller Strava, kontakter din iPhone den pågældende tjeneste direkte. Den kan behandle anmodningen uden for EU, for eksempel i USA, i henhold til sin egen privatlivspolitik. Det samme gælder den virksomhed, der driver en AI-app, du forbinder, og det, den modtager fra Cadence. Anmodninger fra AI-apps passerer gennem Expos hosting, som kører på Cloudflares netværk og kan håndtere dem uden for EU.

Du kan bede os om flere oplysninger om disse sikkerhedsforanstaltninger på [admin@cadence.day](mailto:admin@cadence.day).

## Datasikkerhed {#data-security}

- Al trafik mellem appen og vores servere krypteres under overførsel med TLS.
- Vores databaseudbyder krypterer lagrede data i hvile.
- **Aktivitetsnavne, notetekst og billeder i noter er end-to-end-krypterede** med AES-256-GCM: De krypteres på din enhed, før de gemmes eller uploades, og kun dine enheder har de private nøgler, der skal til for at læse dem. Vi kan ikke læse dem.
- **Andre data er ikke end-to-end-krypterede**: det gælder tidspunkterne for dine tidsblokke, aktivitetsfarver, trackerposter, dine kontooplysninger og alle andre data, der ikke er nævnt ovenfor som krypterede. På vores servere beskyttes de af adgangskontrol og den kryptering i hvile, der er beskrevet ovenfor. Lokationshistorik og sundhedsmålinger når aldrig vores servere; på din iPhone beskyttes de af iOS’ egen filbeskyttelse.
- Dine private krypteringsnøgler opbevares i din iPhones sikre lager (Nøglering). For at bruge dine data på en anden enhed tilknytter du den: Den nye enhed viser en QR-kode, en enhed, der allerede har dine nøgler, scanner den, og du bekræfter, at begge enheder viser det samme sikkerhedsnummer. Nøgler sendes aldrig til os i en form, vi kan læse.

## Dine rettigheder og valg {#your-rights-and-choices}

Du kan:

- **Se og rette** dine data i appen til enhver tid.
- **Beholde dine data på din iPhone** ved at lade Synkronisering i skyen være slået fra, eller stoppe synkroniseringen til enhver tid.
- **Slå Kalender, Lokation eller Sundhed fra** under Indstillinger > Udvidelser og trække tilladelsen tilbage i iOS Indstillinger eller Sundhed-appen.
- **Afbryde forbindelsen til GitHub, Linear, Spotify eller Strava** under Indstillinger > Udvidelser og fjerne Cadences adgang i din konto dér.
- **Pause eller afbryde AI-apps**, ændre, hvad hver af dem må se, og se, hvad hver af dem har spurgt om, under Indstillinger > Privatliv > Forbundne AI-apps.
- **Stoppe reklame-e-mails** med afmeldingslinket i en sådan e-mail, kontakterne i Indstillinger eller siden med e-mailindstillinger.
- **Slette** enkelte poster og billeder, din lokationshistorik eller din sundhedshistorik i appen.
- **Eksportere** dine data:
  - **Indstillinger > Generelt > Eksporter alle data** gemmer dine aktiviteter, tidsblokke, noter, trackere og trackerposter fra din iPhone i læsbar form (appen dekrypterer dem på din iPhone til filen). Hvis du har billeder i noter, er filen en zip-fil, der også indeholder billederne, dekrypteret på din iPhone, og en liste over de billeder, der ikke kunne tages med (for eksempel et, der endnu ikke er hentet til denne iPhone). Filen oprettes på din iPhone og afleveres til iOS’ delingsark; vi modtager ikke en kopi.
  - **Indstillinger > Udvidelser > Eksporter alle udvidelsesdata** gemmer din lokations- og sundhedshistorik i en fil, der er beskyttet med en adgangssætning, du selv vælger, og som du kan importere på en anden iPhone. Vi kan ikke gendanne adgangssætningen.
- **Slette din konto** (se nedenfor).
- **Bede os** om indsigt i, rettelse, eksport eller sletning af dine data, eller om at begrænse eller gøre indsigelse mod brugen af dem. En kopi af dataene i din Cadence-konto omfatter dine forbundne AI-apps under nøglen `ai_apps`: hver forbindelse og dens indstillinger, de navne, du deler, og adgangsloggen. Du har også ret til at indgive en klage til en databeskyttelsesmyndighed.

For at udøve nogen af disse rettigheder kan du kontakte os på: [admin@cadence.day](mailto:admin@cadence.day) eller [dev@cadence.day](mailto:dev@cadence.day).

Kontoradresse: 2 Danziger Str, Berlin 10435, Tyskland

## Sletning af konto {#account-deletion}

Du kan slette din konto i appen: **Indstillinger > Konto > Slet konto** (det kræver en forbindelse). Når du bekræfter:

1. Din indloggingskonto, herunder dit profilbillede, slettes fra vores servere og fra Clerk **med det samme**, så du ikke længere kan logge ind.
2. Dine filer i vores lager, herunder **billeder, du har føjet til noter**, **slettes med det samme** og kan ikke gendannes.
3. Resten af de data, der er gemt i din Cadence-konto, **planlægges slettet permanent 7 dage senere**.
4. Appen logger dig ud.

De data, der slettes efter 7 dage, omfatter din abonnementsstatus, eventuelle supportanmodninger, -visninger og -rapporter, dine e-mailvalg, deres historik og vores registrering af de e-mails, der er sat i kø eller sendt til dig, samt dine forbundne AI-apps, de navne, du deler med dem, og deres adgangslog. Fra det øjeblik, du bekræfter, afvises forbundne AI-apps. Vi beder også RevenueCat om at slette dets oplysninger om dig. **Sletning af din konto opsiger ikke et Cadence Pro-abonnement**: Hvis du abonnerede i iPhone-appen, skal du opsige det i indstillingerne for din Apple-konto, ellers fortsætter Apple med at trække penge. Apple opbevarer sin egen oversigt over dine køb. Hvis du abonnerede på nettet, skal du opsige det under Indstillinger > Abonnement, før du sletter din konto. Stripe opbevarer sin egen oversigt over dine betalinger.

Sletning af kontoen kan ikke fortrydes fra appen. Data, der kun er gemt på din iPhone (herunder lokations- og sundhedshistorik), findes ikke på vores servere; for at fjerne dem fra din iPhone skal du slette appen. Kopier i dine egne iPhone-sikkerhedskopier administreres af Apple under din Apple-konto. Uden en konto fjerner **Indstillinger > Slet data på denne iPhone** dine data fra appen.

## Opbevaring af data {#data-retention}

- **Data på din iPhone** bliver der, indtil du sletter dem, sletter appen eller sletter enheden.
- **Data i din Cadence-konto** opbevares, så længe din konto findes, og slettes som beskrevet under Sletning af konto. Et billede, du sletter i appen, fjernes fra lageret, når sletningen når vores servere.
- **Kalenderbegivenheder** og det, appen læser fra **GitHub, Linear, Spotify og Strava**, gemmes slet ikke af appen.
- **Dine indloggingsoplysninger til tilsluttede tjenester** bliver i din iPhones Nøglering, indtil du afbryder forbindelsen, logger ud eller sletter din konto. Hvis du sletter appen uden at gøre det, kan iOS beholde dem på iPhonen; appen sletter dem, første gang den bruger en tilsluttet tjeneste, efter at du har installeret den igen.
- **Din abonnementsstatus** opbevares, så længe din konto findes. De beskeder, vi modtager fra RevenueCat, slettes efter 90 dage.
- **Forbundne AI-apps:** hver forbindelse og dens indstillinger opbevares, indtil du sletter din konto. De navne, du deler, slettes, så snart ingen forbundet app må se navne. Adgangsloggen slettes efter 90 dage.
- **Dine e-mailvalg, deres historik og vores registrering af e-mails til dig** opbevares, så længe din konto findes, også efter at du har afmeldt dig, og slettes sammen med resten af dine kontodata.
- **Resends logfiler** over e-mails opbevares af Resend i henhold til dens egne opbevaringsperioder; den angiver 30 dage for e-mail- og logdata på sine Free-, Pro- og Scale-abonnementer ([Resend security](https://resend.com/security)).
- **Push-adresser til supportnotifikationer** slettes, når du slår dem fra, logger ud eller sletter din konto (med undtagelse af det, der er beskrevet under “Notifikationer”), og under alle omstændigheder når appen ikke har bekræftet dem i 120 dage.
- **Supportrapporter** slettes efter 30 dage. **Supportanmodninger og listen over, hvad support har åbnet,** slettes efter 12 måneder.
- **Analyse, nedbrudsrapporter og ydelsesdata** opbevares af PostHog, Sentry og Expo i den opbevaringsperiode, der er indstillet for vores konto hos hver udbyder, og slettes derefter.
- Vi kan opbevare oplysninger længere, hvor loven kræver det.

## Børns privatliv {#childrens-privacy}

Appen er ikke beregnet til børn under 16 år. Vi indsamler eller opbevarer ikke bevidst personoplysninger fra børn.

## Værneting {#jurisdiction}

Denne privatlivspolitik er underlagt tysk ret. Alle tvister er underlagt de berlinske domstoles eksklusive kompetence i Berlin, Tyskland.

## Ændringer af denne politik {#changes-to-this-policy}

Vi opdaterer denne politik, når appen ændrer, hvordan den håndterer data. Datoen for “Senest opdateret” øverst viser, hvornår den sidst blev ændret. Når en ændring er væsentlig (for eksempel en ny type data eller en ny tjenesteudbyder), giver vi dig besked i appen eller på e-mail, før den træder i kraft. Tidligere versioner er tilgængelige på anmodning på [admin@cadence.day](mailto:admin@cadence.day).

**Hvad der ændrede sig den 26.12.2026, for version 0.15.0:** Denne version tilføjer abonnement på Cadence Pro på nettet gennem RevenueCats checkout, med Stripe som ny tjenesteudbyder, der behandler betalingen, og det, hver af dem modtager, herunder den e-mailadresse og den rabatkode, du indtaster; og forbundne AI-apps: hvad de kan og ikke kan læse, de navne, du kan dele, og at de opbevares som læsbar tekst, indlogning via Clerk, AI-udbyderen, Expos hosting (på Cloudflare) som ny part, der videresender anmodninger, adgangsloggen og dens 90 dage, pause, afbrydelse, eksport og sletning; og supportnotifikationer, som du selv slår til: den push-adresse, vi så gemmer, Expos push-tjeneste og Apple Push Notification service som den måde, de sendes på, og hvornår adressen slettes. Afsnittet om notifikationer siger ikke længere, at appen ikke anmoder om et push-token. Version 0.14.0 blev ikke udgivet: det, posten nedenfor beskriver for den, kommer i version 0.15.0, og denne politik siger nu overalt “fra version 0.15.0”.

**Hvad der ændrede sig den 26.12.2026:** Denne version tilføjer e-mail: en velkomst-e-mail til nye konti, reklame-e-mails, som du kun får, hvis du tilmelder dig, den registrering, vi gemmer af dit valg, og Resend som ny tjenesteudbyder, der leverer disse e-mails.

**Hvad der ændrede sig den 25.12.2026, for version 0.14.0:** Denne version tilføjer Cadence Pro-abonnementet, med RevenueCat som ny tjenesteudbyder og det, den modtager; supportadgang, som du tillader i et begrænset tidsrum; og supportrapporter, som du selv sender. Intet af dette gælder i tidligere versioner af appen.

**Hvad der også ændrede sig den 25.12.2026:** Denne version tilføjer GitHub, Spotify og Strava, som du kan forbinde fra den næste version af appen, og siger mere om Linear: hvad den læser, hvordan indlogning fungerer, og hvad hver tjeneste får at vide. Det, appen læser fra disse tjenester, vises for dig, gemmes aldrig og sendes aldrig til os. Det er valgfrit at forbinde dem.

**Hvad der ændrede sig den 15.12.2026:** Denne version tilføjer udvidelserne Kalender, Lokation og Apple Sundhed, som de leveres i Cadence 0.12.0 (Lokation læser nu din position én gang, når du registrerer en time, kun Mens appen er i brug; Apple Sundhed læser de angivne typer; lokations- og sundhedshistorik holdes uden for sikkerhedskopier); billeder i noter, deres kryptering og deres plads i din eksport og i sletning af konto; brug af Cadence uden en konto; indlogning med en kode sendt på e-mail og med Google; brugsanalyse via PostHog, beskrevet som den kører; nedbrudsrapporter via Sentry; og en eksport, der oprettes på din iPhone og inkluderer dine billeder.

**Hvad der ændrede sig den 14.11.2026:** Denne version beskriver lokal lagring og Synkronisering i skyen, Lokation og Apple Sundhed, kamera- og fotoadgang, PostHog, Sentry og Expo, hvilke data der er end-to-end-krypterede, sletning af konto, de retsgrundlag, vi bygger på, og internationale dataoverførsler; og fjerner RevenueCat, som appen ikke brugte på det tidspunkt.

</div>
