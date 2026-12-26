<div class="legal-bg">

# Privacybeleid voor de Cadence-app voor visuele tijdregistratie {#privacy-policy-for-cadence-visual-time-tracking-app}

_Ingangsdatum: 24.12.2026_

_Laatst bijgewerkt: 26.12.2026_

Cadence ("wij", "ons" of "onze") zet zich in voor de bescherming van je privacy. Dit Privacybeleid beschrijft welke informatie de Cadence-app (de "App", verspreid via de Apple App Store) en de Cadence-webapp verzamelen, waar die wordt opgeslagen, wie haar verwerkt en welke keuzes je hebt. We hanteren een terughoudende aanpak: we verzamelen alleen wat de App nodig heeft om te werken en om te kunnen worden verbeterd.

## Samenvatting {#summary}

- Je tijdblokken, activiteiten, notities en trackers worden opgeslagen **op je iPhone**. Het kopiëren ervan naar je Cadence-account ("Cloudsynchronisatie") staat **standaard uit** en je kunt het op elk moment aan- of uitzetten.
- Je kunt de App gebruiken **zonder account**. Met een account maken je login, je account en je versleutelingssleutels gebruik van onze servers, ook als Cloudsynchronisatie uit staat.
- **Activiteitnamen, notitietekst en foto's in notities worden op je apparaat versleuteld** voordat ze worden bewaard of geüpload. Andere gegevens, zoals de tijden die je logt, zijn niet end-to-end versleuteld.
- **Agenda, Locatie en Apple Gezondheid zijn optionele extensies.** Wat zij lezen blijft op je iPhone en wordt **nooit naar ons geüpload**.
- **Je kunt GitHub, Linear, Spotify of Strava verbinden, als je dat wilt.** Je iPhone leest dan rechtstreeks uit je account daar. Cadence kan daarin niets wijzigen, en wat er wordt gelezen wordt **aan jou getoond, nooit opgeslagen en nooit naar ons gestuurd**.
- **Als je een abonnement op Cadence Pro neemt**, verwerkt Apple de betaling in de iPhone-App. In de webapp verwerkt Stripe de betaling via de checkout van RevenueCat. Wij ontvangen nooit je kaartgegevens. RevenueCat laat de App weten of je abonnement actief is.
- **Je kunt een AI-app koppelen**, zoals Claude, ChatGPT of Cursor, en haar vragen stellen over de tijd die je registreert. Ze kan alleen lezen, alleen wat jij haar laat zien, en **nooit je notities of je versleutelde activiteitnamen**. Je kunt haar op elk moment pauzeren of ontkoppelen.
- **Onze support kan alleen een beperkt overzicht van je account zien als je dat toestaat**, voor een beperkte tijd, en nooit je activiteitnamen of notities.
- **Met een account krijg je één welkomstmail. We sturen je alleen gidsen, video's of journaalartikelen als je je daarvoor aanmeldt**, en je kunt je op elk moment afmelden. Resend bezorgt deze e-mails.
- We gebruiken een klein aantal dienstverleners (hieronder vermeld). We verkopen je gegevens niet, delen ze niet voor advertenties en volgen je niet in andere apps en op andere websites.

## Waar je gegevens worden opgeslagen {#where-your-data-is-stored}

### Op je iPhone {#on-your-iphone}

De App bewaart je gegevens in een database op je iPhone. Dat zijn onder meer je activiteiten, tijdblokken (de uren die je logt), notities, trackers en trackeritems. Net als andere appgegevens op je iPhone is deze database opgenomen in de eigen back-ups van je iPhone (bijvoorbeeld iCloud-back-up, als je die gebruikt), die Apple beheert onder je Apple-account.

Als je ze aanzet, worden je **locatiegeschiedenis en je Gezondheid-metingen** bewaard in een aparte database op je iPhone die **is uitgesloten van iCloud- en apparaatback-ups**. Een nieuwe of herstelde iPhone begint daarom zonder deze gegevens, tenzij je ze zelf overzet met **Exporteer alle extensiegegevens** (zie "Je rechten en keuzes").

### Cadence gebruiken zonder account {#using-cadence-without-an-account}

Je kunt bij het starten van de App **Ga door zonder account** kiezen. Je gegevens blijven dan alleen op je iPhone: niets van wat je vastlegt wordt naar onze servers gestuurd en er is geen login. Als je je iPhone kwijtraakt of wist, kunnen wij die gegevens niet herstellen. De extensies hebben een account nodig. Crashrapporten, productanalyse en prestatiemetingen (hieronder beschreven) gelden ook zonder account; ze bevatten nooit de inhoud die je vastlegt. Je kunt later in Instellingen een account aanmaken.

### In je Cadence-account (Cloudsynchronisatie) {#in-your-cadence-account-cloud-sync}

**Cloudsynchronisatie** (Instellingen > Algemeen) bepaalt of je activiteiten, tijdblokken, notities, foto's in notities, trackers en trackeritems ook worden gekopieerd naar je Cadence-account op onze servers.

- **Uit (de standaard, "lokale modus").** Die gegevens blijven op je iPhone. Ze worden niet geüpload. Je account, je login en je versleutelingssleutels maken nog wel gebruik van onze servers (zie hieronder). Sommige inzichten die op onze servers worden berekend, vereisen dat Cloudsynchronisatie aan staat.
- **Aanzetten.** Voordat er iets wordt geüpload, vraagt de App je dit te bevestigen. Daarna uploadt ze alles wat je hebt vastgelegd terwijl synchronisatie uit stond en kopieert ze de bestaande geschiedenis van je account naar je iPhone. Een scherm "Je gegevens synchroniseren" toont de voortgang. Daarna worden nieuwe wijzigingen op de achtergrond geüpload.
- **Weer uitzetten.** De synchronisatie stopt. Er wordt niets verwijderd, niet op je iPhone en niet in je account: wat al was geüpload blijft in je account staan totdat je het verwijdert of je account verwijdert.
- **De webapp gebruiken.** De Cadence-webapp toont alleen gegevens die in je Cadence-account staan. Als je met hetzelfde account inlogt in de webapp, zet de App Cloudsynchronisatie aan en laat je dat weten. Je kunt het weer uitzetten in Instellingen > Algemeen; de webapp ontvangt dan geen nieuwe gegevens meer van je iPhone.
- **Meerdere apparaten.** Cloudsynchronisatie wordt nog afgemaakt. Reken er nog niet op dat meerdere apparaten daarmee volledig gelijk blijven lopen; als je dezelfde gegevens op twee apparaten bewerkt, kan het zijn dat een wijziging niet op het andere apparaat verschijnt.

### Gegevens die altijd naar onze servers gaan als je een account hebt {#data-that-always-goes-to-our-servers-when-you-have-an-account}

Ook in de lokale modus gebruikt de App onze servers voor:

- inloggen en het beheer van je account (via Clerk, zie hieronder);
- je **publieke** versleutelingssleutels, die andere apparaten die je koppelt nodig hebben om je versleutelde gegevens te kunnen lezen (privésleutels verlaten je apparaten nooit);
- het koppelen van een nieuw apparaat aan je versleutelingssleutels (wij kunnen de sleutels niet lezen);
- verzoeken om je account te verwijderen;
- vanaf versie 0.15.0 je Cadence Pro-status en toegang voor support of een supportrapport, als je die toestaat of verstuurt (zie hieronder);
- de welkomstmail, je e-mailkeuzes en de e-mails waarvoor je je aanmeldt (zie „E-mail van ons” hieronder);
- vanaf versie 0.15.0 de AI-apps die je koppelt, als je er een koppelt (zie hieronder);
- vanaf versie 0.15.0 het pushadres van je iPhone, als je supportmeldingen aanzet (zie „Meldingen”).

## Informatie die we verzamelen {#information-we-collect}

### Accountgegevens {#account-information}

Wanneer je een account aanmaakt, verwerkt onze authenticatieprovider Clerk je e-mailadres, je naam (als je die opgeeft, of als die afkomstig is van Apple of Google wanneer je daarmee inlogt), je gebruikersnaam, je profielfoto (als je er een toevoegt, of de foto die Google levert wanneer je met Google inlogt) en de identificatiecode van het Apple- of Google-account waarmee je inlogt. Je kunt inloggen met **Log in met Apple**, **Log in met Google** of **je e-mailadres**: we mailen je een eenmalige code om in te loggen (accounts die al een wachtwoord hebben, kunnen dat ook gebruiken). Met Log in met Apple kun je je e-mailadres voor ons verborgen houden. Wij ontvangen je Apple- of Google-wachtwoord niet. Ook slaan we bij Clerk kleine accountinstellingen op, zoals of je de introductie hebt afgerond, de laatste App-versie die je gebruikte en of je de webapp gebruikt.

**E-mail van ons**

Dit geldt als je een account hebt.

- **Welkomstmail.** Een nieuw account krijgt één welkomstmail, met een link naar een korte introductievideo, de eerste stappen en een link naar je e-mailkeuzes. Het is een servicebericht over je account en bevat geen reclame, dus je hoeft je er niet voor aan te melden.
- **Reclamemail, alleen als je je aanmeldt.** Er zijn twee onderwerpen, **Gidsen en video's** en **Journaal** (nieuwe artikelen). Beide staan uit totdat je ze aanzet: met een vakje bij het aanmaken van je account, dat niet vooraf is aangevinkt, met de schakelaars in Instellingen of op de pagina met e-mailvoorkeuren waarnaar onze e-mails linken.
- **Afmelden.** Elke reclamemail heeft een afmeldlink met één klik. Je kunt een onderwerp ook uitzetten in Instellingen of op de voorkeurenpagina, of het ons vragen via [admin@cadence.day](mailto:admin@cadence.day).
- **Vastlegging van je keuze.** Als bewijs van waarmee je akkoord bent gegaan, bewaren we op onze servers, bij je account, je huidige keuze per onderwerp en een geschiedenis van elke aanmelding en afmelding, met de datum en de plek waar je die deed. We bewaren ook welke e-mails we voor je in de wachtrij hebben gezet of hebben verstuurd, en wanneer, zodat je niet twee keer dezelfde krijgt.
- **Links.** De voorkeuren- en afmeldlinks bevatten een willekeurige code die voor je account is gemaakt. Het is niet je e-mailadres of de identificatiecode van je account.
- **Bezorging.** **Resend** bezorgt deze e-mails voor ons. Het ontvangt je e-mailadres en de e-mail zelf, inclusief die links, en houdt logboeken bij van de bezorging. Resend slaat deze gegevens op in de Verenigde Staten ([Resend en de AVG](https://resend.com/security/gdpr)).

### Je tijdregistratiegegevens {#your-time-tracking-content}

- **Activiteiten**: naam, kleur en volgorde. **Activiteitnamen worden op je apparaat versleuteld.**
- **Tijdblokken**: de begin- en eindtijd van elk gelogd uur en bij welke activiteit het hoort. Deze zijn **niet** end-to-end versleuteld.
- **Notities**: **notitietekst wordt op je apparaat versleuteld.** Het tijdstip waarbij een notitie hoort, niet.
- **Foto's in notities** (maximaal vier per notitie, gekozen uit je fotobibliotheek): **versleuteld op je apparaat voordat ze het verlaten**, met een sleutel die alleen je gekoppelde apparaten hebben. De locatie- en cameragegevens die in een foto zijn opgeslagen, worden eerst verwijderd. De App uploadt het versleutelde bestand alleen naar een privéopslagruimte in je Cadence-account als Cloudsynchronisatie aan staat; wij kunnen het niet openen. Wat wij kunnen zien is technisch: de bestandsgroottes, de breedte en hoogte van de foto, de plaats in de notitie en het tijdstip van toevoegen. De beschrijving van de foto (alt-tekst) is versleuteld zoals notitietekst.
- **Trackers en trackeritems**, inclusief modules (bijvoorbeeld stemming of energie) en momenten (bijvoorbeeld een filmtitel, een beoordeling en wat je erover schreef): **niet** end-to-end versleuteld.

Deze inhoud blijft op je iPhone, tenzij Cloudsynchronisatie aan staat (of je de webapp gebruikt, die haar uit je account leest).

### Cadence Pro-abonnement {#cadence-pro-subscription}

Dit geldt vanaf versie 0.15.0 van de App. Je kunt je abonneren in de iPhone-App of in de Cadence-webapp.

- **In de iPhone-App verkoopt Apple** het abonnement en verwerkt de betaling, onder je overeenkomst met Apple. Wij ontvangen je kaart- of bankgegevens niet.
- **In de webapp verkopen wij het abonnement zelf** (Cadence is de verkoper, ook wel „merchant of record” genoemd), via een checkout van **RevenueCat**, dat **Stripe** gebruikt om de betaling te verwerken. De checkout vraagt om je e-mailadres, je betaalgegevens en de gegevens van je factuuradres die nodig zijn om de belasting te berekenen; hij vult je land in op basis van je IP-adres, en je kunt dat wijzigen. **Stripe** verwerkt je betaalgegevens. Noch wij noch RevenueCat ontvangen je kaartnummer. RevenueCat gebruikt het e-mailadres dat je invult om je bonnetjes en e-mails over je abonnement te sturen, zoals de bevestiging, verlengingen en betalingsproblemen, elk met een link om het te beheren. Als je een kortingscode invult, ontvangt RevenueCat de code en past die toe. Stripe gebruikt betaalgegevens ook om fraude te voorkomen, onder zijn eigen privacybeleid.
- **RevenueCat** laat de App en onze servers weten of Cadence Pro actief is. Het ontvangt je **Cadence-accountidentificatie** en je **aankoopgegevens**, van Apple of uit zijn eigen checkout op het web: het product, de prijs, de valuta en het land, een eventuele kortingscode, de data van aankoop, verlenging, verloop, opzegging of terugbetaling en of je in een gratis proefperiode zit. Zoals bij elke internetverbinding ontvangt het ook je IP-adres en technische gegevens zoals de versies van de App en het besturingssysteem. Als je bent ingelogd zonder actief abonnement, vraagt de App RevenueCat nog steeds of er een aankoop is, zodat RevenueCat dan ook je accountidentificatie ontvangt.
- Wij sturen RevenueCat **niet** je naam, je e-mailadres of iets van wat je in Cadence registreert, en we gebruiken het niet voor advertenties. Op het web vul je je e-mailadres zelf in bij de checkout van RevenueCat.
- **Op onze servers** bewaren we, met je accountidentificatie, de status van je abonnement: het product, de winkel, of het actief is, een proefperiode, wordt verlengd of is opgezegd, de bijbehorende data en de link om het te beheren. We bewaren ook de berichten die RevenueCat ons stuurt over wijzigingen daarin. Daarin staat de prijs niet.
- Als je de App zonder account gebruikt, kun je geen abonnement nemen en neemt de App geen contact op met RevenueCat.

### Toegang voor support en supportrapporten (optioneel) {#support-access-and-support-reports-optional}

Dit geldt vanaf versie 0.15.0 van de App, en alleen als je een account hebt. Het is er zodat wij je kunnen helpen bij een probleem.

**Toegang voor support.** Onze support kan vragen om je account te mogen bekijken, met een reden zoals synchronisatie of ontbrekende namen. Het verzoek verschijnt in de App. **Er wordt niets aan support getoond tenzij je het toestaat.**

- **Hoe lang:** 1 uur. Je kunt dit verlengen tot 4 of 24 uur, geteld vanaf het moment dat je toestemming gaf, en je kunt het op elk moment stoppen in **Instellingen > Hulp > Toegang voor support**. Daarna moet support opnieuw vragen.
- **Wat support kan zien**, uit de gegevens in je Cadence-account: de kleuren, pictogrammen, volgorde en status van je activiteiten; de tijden die je in de afgelopen 14 dagen hebt gelogd en bij welke activiteit ze horen; of elke activiteitnaam versleuteld, onversleuteld of leeg is; en technische gegevens, zoals hoeveel notities, module-items en gekoppelde apparaten je hebt, welke ingebouwde modules je gebruikt, of je Cadence Pro hebt en wanneer er voor het laatst gegevens binnenkwamen. Als je een supportrapport hebt verstuurd, kan support dat ook zien.
- **Wat support niet kan zien:** activiteitnamen, notitietekst, foto's, wat je in modules en momenten hebt ingevoerd, de namen van modules die je zelf maakte en je versleutelingssleutels. Het overzicht is **alleen-lezen**: support kan niets wijzigen.
- **Wat je zelf kunt controleren:** de App toont eerdere verzoeken en elke keer dat support iets heeft geopend.

**Supportrapporten.** Je kunt zelf een rapport versturen in **Instellingen > Hulp**. De App toont je het hele rapport voordat je het verstuurt. Het bevat de App-versie, het besturingssysteem, de taal en tijdzone, de status van Cloudsynchronisatie, of dit apparaat versleutelingssleutels heeft, of elke activiteitnaam zichtbaar, leeg of onleesbaar was (nooit de naam zelf) en recente foutmeldingen. De App haalt activiteitnamen uit foutmeldingen, maar lees ze liever door voordat je verstuurt. Door het rapport te versturen kan support het openen, zonder apart verzoek.

### Extensies: Agenda, Locatie en Apple Gezondheid (optioneel) {#extensions-calendar-location-and-apple-health-optional}

Extensies voegen informatie toe naast de uren die je logt. Elke extensie staat **uit totdat je haar aanzet** in **Instellingen > Extensies**, vereist een account en iOS vraagt de eerste keer om je toestemming. De pagina van elke extensie in Instellingen laat zien wat ze kan lezen, waar haar gegevens worden bewaard en hoe je ze verwijdert. Wat de drie ingebouwde extensies lezen, blijft op je iPhone en wordt **nooit geüpload** naar onze servers; het maakt geen deel uit van Cloudsynchronisatie.

#### Agenda {#calendar}

- De App **leest** de afspraken van de agenda's op je iPhone (titel, begin- en eindtijd en de kleur van de agenda) om ze te tonen naast het uur dat je opent en in de agenda van die dag.
- Afspraken worden telkens wanneer ze worden getoond live van je iPhone gelezen en alleen in het geheugen bewaard. Ze worden door de App **nooit opgeslagen, gesynchroniseerd of geüpload**, en de App maakt, wijzigt of verwijdert nooit agenda-afspraken. Ze heeft geen toegang tot Herinneringen.
- Zet haar uit in Instellingen > Extensies > Agenda en trek de toegang in bij iOS-instellingen > Privacy en beveiliging > Agenda's.

#### Locatie {#location}

- De App vraagt alleen om locatietoegang **Tijdens gebruik van de app**. Ze vraagt nooit om toegang "Altijd" en legt je locatie niet op de achtergrond vast.
- Wanneer je een uur logt, leest de App je huidige positie **één keer**, met een benaderde nauwkeurigheid (ongeveer 100 meter, niet geschikt voor navigatie; de schakelaar "Exacte locatie" van iOS wordt gerespecteerd), en bewaart die als de plaats van dat uur, zodat de App op een kaart kan tonen waar je uren plaatsvonden.
- **De locatiegeschiedenis wordt alleen op je iPhone bewaard**, in de database die is uitgesloten van back-ups. Ze wordt **nooit geüpload** naar onze servers. De kaart zelf wordt op je iPhone getekend met Apple Kaarten.
- Locatie uitzetten stopt het vastleggen en laat de geschiedenis staan. **Instellingen > Extensies > Locatie > Verwijder locatiegeschiedenis** verwijdert haar. De locatiegeschiedenis wordt bewaard totdat je haar verwijdert of de App verwijdert.

#### Apple Gezondheid {#apple-health}

- De App **leest** deze soorten uit Apple Gezondheid, als uurtotalen: hartslag, rusthartslag, hartslagvariabiliteit, stappen, loop- en hardloopafstand, fietsafstand, getrapte verdiepingen, trainingsminuten, staande uren, actieve energie, slaap, trainingen en mindfulnessminuten. Je kiest welke in het toestemmingsvenster van iOS. Er wordt niets anders gelezen, en geen klinische gezondheidsgegevens.
- **Er wordt nooit iets naar Apple Gezondheid geschreven.** iOS vereist dat de App een beschrijving voor schrijven naar Gezondheid bevat omdat de App de HealthKit-bevoegdheid heeft, maar de App gebruikt die niet.
- **Gezondheidsgegevens worden alleen op je iPhone bewaard**, in de database die is uitgesloten van back-ups. Ze worden **nooit geüpload** naar onze servers en maken geen deel uit van Cloudsynchronisatie.
- Gezondheidsgegevens worden **niet gebruikt voor advertenties, marketing of datamining, niet verkocht, niet gedeeld met derden** en niet gebruikt voor enig ander doel dan ze aan jou in de App te tonen.
- **Instellingen > Extensies > Gezondheid > Verwijder gezondheidsgeschiedenis** verwijdert ze. Je kunt de toegang ook op elk moment intrekken in de Gezondheid-app (Delen > Apps > Cadence). Gezondheidsmetingen worden bewaard totdat je ze verwijdert of de App verwijdert.

### Verbonden diensten: GitHub, Linear, Spotify en Strava (optioneel) {#connected-services-github-linear-spotify-and-strava-optional}

Deze extensies tonen wat je in een andere dienst hebt gedaan naast de uren die je logt. Ze werken pas nadat je **je eigen account verbindt** in **Instellingen > Extensies**, op de inlogpagina van die dienst. Ze zijn alleen beschikbaar in de iPhone-App.

| Dienst | Wat de App leest | Waarvoor het dient |
| --- | --- | --- |
| **GitHub** | De identificatiecode en naam van je account; je commits (identificatiecode, titel en tijd); pull requests die je opende, samenvoegde of beoordeelde (nummer, titel, link en tijden); en hun repository en organisatie, inclusief of de repository privé is. **Nooit je code.** | De commits en pull requests van een uur |
| **Linear** | Aan jou toegewezen issues: identificatiecode, titel, link, wanneer ze werden gestart en voltooid, punten, en de namen van het project en het team | De issues die je in een uur of een dag startte of voltooide |
| **Spotify** | De nummers die je het laatst afspeelde (maximaal 50): titel, artiest, link, lengte en wanneer je ze afspeelde | De muziek die je in een uur afspeelde |
| **Strava** | Je activiteiten rond het uur dat je opent: naam, sport, starttijd, bewegingstijd en afstand. **Niet je routes of hartslag.** | De activiteiten die je in een uur startte |

- **Alleen lezen.** De App kan in deze diensten niets aanmaken, wijzigen of verwijderen.
- **De toestemming kan ruimer zijn dan wat de App leest.** De toestemming van GitHub voor commits omvat ook de bestanden in de repository's die je kiest, en die van Linear omvat alles wat je daar kunt lezen. De App vraagt deze diensten alleen om wat de tabel vermeldt.
- **Niet opgeslagen.** De App leest deze informatie op het moment dat ze die aan jou toont. Ze houdt de informatie in het geheugen van je iPhone zolang die op het scherm staat en tot twee minuten daarna, zodat ze niet twee keer hoeft te vragen, en slaat haar nooit op. Ze maakt geen deel uit van Cloudsynchronisatie, exports, analyses of crashrapporten, en wij ontvangen haar nooit.
- **Je login** bij elke dienst wordt bewaard in de beveiligde opslag van je iPhone (de Keychain), alleen op die iPhone en niet in back-ups. Voor **Spotify en Strava** gebruik je een app die je zelf bij hen registreert. Het Client ID daarvan en, voor Strava, het Client Secret worden op dezelfde plek bewaard en alleen naar die dienst gestuurd.
- **Inloggen bij GitHub en Linear loopt via onze server.** Deze diensten vereisen een geheim dat niet in een app kan worden bewaard. Onze server geeft je login door aan de dienst en terug naar je iPhone wanneer je verbinding maakt, wanneer de login wordt vernieuwd en wanneer je de verbinding verbreekt. Hij slaat die niet op en schrijft haar niet naar zijn logboeken, die alleen vermelden om welke dienst het ging en of de stap lukte. We gebruiken haar niet om je account te lezen. Logins bij Spotify en Strava lopen niet via onze server.
- **Wat de dienst te weten komt.** Je iPhone neemt rechtstreeks contact op met de dienst, dus de dienst ontvangt je IP-adres en ziet welke app wat opvraagt. De dienst verwerkt dit, en je account, onder haar eigen privacybeleid: [GitHub](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement), [Linear](https://linear.app/privacy), [Spotify](https://www.spotify.com/legal/privacy-policy/), [Strava](https://www.strava.com/legal/privacy).
- **Verbinding verbreken.** **Instellingen > Extensies**, dan de dienst, dan **Verbreek verbinding** verwijdert de login van je iPhone. Bij GitHub, Linear en Strava vraagt de App de dienst ook om die in te trekken. Spotify biedt geen manier om dat vanuit de App te doen, dus je kunt de toegang ook verwijderen in je Spotify-account. **Verbreek en verwijder gegevens** verwijdert ook het Client ID en het Client Secret dat je hebt ingevoerd. Uitloggen bij Cadence verwijdert dit alles van je iPhone, en dat doet het verwijderen van je account ook.

### Gekoppelde AI-apps (optioneel) {#connected-ai-apps-optional}

Dit geldt vanaf versie 0.15.0 van de App. Je kunt een AI-app, zoals Claude, ChatGPT of Cursor, aan je Cadence-account koppelen en haar vragen stellen over de tijd die je hebt geregistreerd. In de AI-app voeg je een connector toe met het adres `https://app.cadence.day/mcp` en log je in met je Cadence-account. Alleen AI-apps op de lijst van Cadence kunnen koppelen. Je beheert ze in **Instellingen > Privacy > Gekoppelde AI-apps**, in de iPhone-App en in de webapp.

Een AI-app leest wat er in je Cadence-account op onze servers staat, dus Cloudsynchronisatie moet aan staan. Wat je registreert terwijl Cloudsynchronisatie uit staat, blijft op je iPhone, en geen enkele AI-app kan het lezen.

- **Inloggen.** Je logt in via Clerk, onze authenticatieprovider, met OAuth. De AI-app ontvangt een toegangstoken voor je Cadence-account, nooit je wachtwoord. Onze server controleert het token bij elk verzoek bij Clerk.
- **Wat een AI-app kan lezen.** Dat kies je voor elke app apart, op het scherm van die app:
  - **Geregistreerde tijd** (aan bij het koppelen): wanneer elk van je tijdsblokken begint en eindigt, met een code in plaats van de naam van de activiteit, en totalen die daaruit zijn berekend.
  - **Activiteiten** (aan bij het koppelen): de kleur en het pictogram van elke activiteit en of ze is gearchiveerd, met dezelfde code.
  - **Activiteitnamen** (uit totdat je ze aanzet): alleen de namen die je kiest om te delen, één voor één, en die je voor de AI-app anders kunt formuleren. **Een gedeelde naam is niet end-to-end versleuteld.** Hij wordt naar Cadence gestuurd en als leesbare tekst op onze servers bewaard, en elke gekoppelde AI-app die namen mag zien, kan hem lezen. Hij wordt van onze servers verwijderd zodra geen enkele gekoppelde app namen meer mag zien.
  - **Hoe ver terug:** de laatste 30 dagen, 90 dagen (de standaard), 1 jaar of alles.
- **Wat een AI-app nooit kan lezen:** je notities, foto's in notities, modules en momenten, de activiteitnamen die je niet deelt (die blijven versleuteld), je accountgegevens en je versleutelingssleutels. Ze kan alleen lezen: ze kan niets aanmaken, wijzigen of verwijderen in Cadence.
- **De AI-aanbieder.** Wat Cadence aan een AI-app teruggeeft, wordt ontvangen door het bedrijf dat die app beheert, onder je overeenkomst met dat bedrijf en zijn privacybeleid, niet het onze. De AI-app kan andere hulpmiddelen hebben die kunnen doorgeven wat ze leest, en dat kunnen wij niet tegenhouden. Als je een app pauzeert of ontkoppelt, wordt wat ze al had ontvangen niet verwijderd.
- **De hosting van Expo geeft de verzoeken door.** Ons adres `app.cadence.day` wordt gehost door Expo, waarvan de hosting op Cloudflare draait. Elk verzoek van een AI-app, met haar toegangstoken en het IP-adres waar het vandaan komt, gaat via de hosting van Expo naar onze server bij Supabase, en het antwoord gaat langs dezelfde weg terug. Onze code daar bewaart niets en logt niets over het verzoek of het antwoord. Expo kan technische gegevens van elk verzoek vastleggen, zoals het tijdstip en het adres, onder zijn eigen privacybeleid.
- **Het toegangslogboek.** Van elk verzoek dat een AI-app doet, bewaren we het tijdstip, welke app het was, waarom ze vroeg (bijvoorbeeld „je geregistreerde tijd lezen”), hoeveel resultaten ze kreeg en of het werd toegestaan of geweigerd en waarom. We bewaren nooit de vragen die je de AI-app stelt, de details van het verzoek of de antwoorden. Op het scherm van elke app zie je haar laatste 20 verzoeken. **Het toegangslogboek wordt na 90 dagen verwijderd.**
- **Wat we van elke koppeling bewaren:** de naam en het webadres van de app, wat je haar laat zien en hoe ver terug, of ze actief, gepauzeerd of ontkoppeld is, en wanneer je haar hebt gekoppeld en voor het laatst hebt gebruikt. We bewaren dit totdat je je account verwijdert. Het technische logboek van onze server noteert het soort verzoek, of het werd toegestaan en hoe lang het duurde, nooit wie vroeg, welke app het was of wat er werd gevraagd of geantwoord.
- **Pauzeren en ontkoppelen.** **AI-apps toestaan mijn gegevens te lezen** pauzeert alle apps tegelijk. Op het scherm van elke app kun je uitzetten wat ze mag zien, haar pauzeren of ontkoppelen. Een wijziging geldt vanaf het volgende verzoek van de app. Een ontkoppelde app wordt geweigerd, ook als ze opnieuw inlogt, totdat je haar weer toestaat, en ze ziet daarna geen activiteitnamen totdat je die weer aanzet. Een app die 90 dagen niet wordt gebruikt, wordt automatisch gepauzeerd. Ontkoppelen blokkeert de app meteen in Cadence; je kunt Cadence ook verwijderen in de eigen instellingen van de AI-app.

### Camera en foto's {#camera-and-photos}

- **Camera**: om de QR-code te scannen wanneer je een nieuw apparaat koppelt aan je versleutelingssleutels, en om een profielfoto te maken als je daarvoor kiest.
- **Fotobibliotheek**: om een profielfoto te kiezen en om foto's aan je notities toe te voegen. De App leest alleen de foto's die je kiest; ze slaat niets op in je fotobibliotheek.

De App heeft geen toegang tot je contacten of microfoon en neemt geen geluid op.

### Meldingen {#notifications}

De optionele dagelijkse herinnering wordt op je iPhone ingepland. Ze gebruikt geen pushberichten.

**Supportmeldingen (optioneel).** Dit geldt vanaf versie 0.15.0 van de iPhone-App, en alleen als je een account hebt. Je kunt vragen om een melding wanneer onze support vraagt om je account te bekijken: zet **Meld het me als support het vraagt** aan in **Instellingen > Hulp > Toegang voor support**, of direct na het versturen van een supportrapport, en sta meldingen toe wanneer iOS erom vraagt. Pas dan krijgt de App een pushadres voor deze iPhone en slaat het op onze servers op, samen met je accountidentificatie en een willekeurige identificatiecode die de App voor deze iPhone aanmaakt (niet de identificatiecode van Apple voor je apparaat).

- **Hoe het wordt verzonden.** Wanneer support vraagt om je account te bekijken, stuurt onze server de melding „Cadence support has a question for you” via de **pushdienst van Expo**, die haar doorgeeft aan de **Apple Push Notification service**, die haar op je iPhone aflevert. Zij ontvangen het pushadres en die zin. De melding zegt nooit waar het verzoek over gaat en bevat niets van wat je registreert. Je krijgt er hooguit één per verzoek. Als je erop tikt, opent het verzoek in de App; ze staat nooit zelf iets toe.
- **Uitzetten.** Als je de meldingen uitzet, uitlogt of je account verwijdert, wordt het pushadres van onze servers verwijderd, en de App vraagt iOS ook geen pushberichten meer voor haar te accepteren. Die tweede stap werkt zonder verbinding, dus je krijgt geen meldingen meer, ook als onze server niet bereikbaar is.
- **Als onze server niet antwoordt wanneer je uitlogt.** De App wacht maximaal 4 seconden. Als onze server dan nog niet heeft geantwoord, krijg je nog steeds geen meldingen meer, maar het pushadres kan op onze servers blijven staan totdat je de App op deze iPhone weer met hetzelfde account opent, een ander account supportmeldingen op deze iPhone aanzet, Expo meldt dat het adres niet meer geldig is, of er 120 dagen voorbij zijn. Voor die nieuwe poging bewaart de App op de iPhone alleen je accountidentificatie, nooit je login.
- **Verloop.** Een pushadres dat de App 120 dagen niet heeft bevestigd, wordt verwijderd. Een account bewaart pushadressen voor maximaal 10 iPhones; de adressen die het langst niet zijn gezien, worden het eerst verwijderd.

### Productanalyse (PostHog) {#product-analytics-posthog}

Om te begrijpen hoe de App wordt gebruikt en om haar te verbeteren, stuurt de iPhone-App telkens wanneer ze draait gebruiksgebeurtenissen naar PostHog, met of zonder account: bijvoorbeeld dat de App is geïnstalleerd, bijgewerkt, geopend of naar de achtergrond is verplaatst, en welke schermen zijn bekeken, samen met apparaat- en appgegevens (apparaatmodel, besturingssysteem en versie, appversie, taal en een willekeurige identificatiecode die PostHog op je apparaat aanmaakt). Deze willekeurige identificatiecode is **niet gekoppeld aan je account of je identiteit**: de App vertelt PostHog nooit wie je bent, en de gebeurtenissen worden niet gebruikt om je te volgen in apps of websites van andere bedrijven of voor advertenties. De App stuurt je naam, e-mailadres, Cadence-accountidentificatie, activiteitnamen, notities, foto's, agenda-afspraken, locatie, Gezondheidsgegevens of enige inhoud die je vastlegt niet mee, en ze neemt je scherm niet op. Van links die de App openen worden de privégedeelten verwijderd voordat er een gebeurtenis wordt verstuurd. Deze analyses worden niet gebruikt in de webapp. We gebruiken de EU-cloud van PostHog, die deze gegevens opslaat in de EU (Frankfurt, Duitsland).

### Crashrapporten en diagnostiek (Sentry) {#crash-reports-and-diagnostics-sentry}

Wanneer de App crasht of een fout tegenkomt, waaronder een mislukte versleuteling of ontsleuteling van je gegevens, stuurt ze een rapport naar Sentry zodat we het probleem kunnen oplossen. Een rapport bevat technische gegevens: het type en de tekst van de fout, waar in de code van de App het gebeurde, de versies van de App en het besturingssysteem en het apparaatmodel, en een korte lijst van recente technische stappen van de App. Voordat een rapport je iPhone verlaat, verwijdert de App e-mailadressen, account- en recordidentificaties, logintokens, versleutelde gegevens en velden zoals notitietekst, namen, titels en locaties. Rapporten bevatten **nooit** je versleutelingssleutels, schermafbeeldingen van de App of de inhoud die je vastlegt, en ze zijn niet aan je account gekoppeld.

### Prestaties van de App (Expo) {#app-performance-expo}

De App stuurt prestatiemetingen naar Expo, het platform waarop ze is gebouwd: bijvoorbeeld hoe lang de App nodig heeft om te starten en een scherm te tonen, met de schermnaam, het apparaatmodel, het besturingssysteem en de appversie. Deze metingen bevatten je inhoud niet.

## Hoe we je informatie gebruiken {#how-we-use-your-information}

We gebruiken je informatie om:

- de App en je account te leveren, inclusief inloggen, Cloudsynchronisatie, de webapp en het koppelen van apparaten;
- je activiteiten, tijd, notities, foto's, trackers, inzichten en, als je ze aanzet, je agenda-afspraken, kaart, Gezondheidsmetingen en informatie van de diensten die je verbindt te tonen;
- Cadence Pro leveren als je je abonneert, in de App of op het web, en de limieten van het gratis abonnement toepassen;
- de AI-apps die je koppelt antwoorden, met alleen wat jij ze laat zien, en je tonen waar ze om hebben gevraagd;
- je te helpen wanneer je contact opneemt met support, met de toegang die je toestaat of het rapport dat je verstuurt;
- je de welkomstmail sturen en, als je je aanmeldt, gidsen, video's en journaalartikelen;
- problemen te vinden en op te lossen, en de App te verbeteren.

We verkopen, verhuren of delen je persoonsgegevens niet met anderen voor hun reclame- of marketingdoeleinden, en we volgen je niet in de apps of op de websites van andere bedrijven. Resend verstuurt onze eigen e-mail namens ons, als onze dienstverlener. We maken gegevens alleen bekend als de wet dat vereist (bijvoorbeeld om te voldoen aan een geldig gerechtelijk bevel).

## Rechtsgronden {#legal-bases}

Op grond van de Algemene Verordening Gegevensbescherming van de EU (AVG) baseren we ons op deze rechtsgronden:

- **Om de dienst te leveren waarvoor je je hebt aangemeld (uitvoering van een overeenkomst):** je account en login, versleutelingssleutels en het koppelen van apparaten, Cloudsynchronisatie, foto's in notities en de webapp, Cadence Pro, de betaling ervoor op het web en de status van het abonnement, de welkomstmail, gegevensexport en het verwijderen van je account.
- **Ons gerechtvaardigd belang om Cadence draaiende te houden en te verbeteren:** crashrapporten en diagnostiek (Sentry), productanalyse (PostHog) en prestatiemetingen (Expo). Deze bevatten nooit de inhoud die je vastlegt.
- **Je toestemming:** Agenda, Locatie en Apple Gezondheid. Je zet ze zelf aan, iOS vraagt om je toestemming en je kunt die op elk moment intrekken in Instellingen > Extensies, de iOS-instellingen of de Gezondheid-app. Intrekken heeft geen gevolgen voor wat eerder is vastgelegd; gebruik de verwijderopties om het te wissen.
- **Je toestemming, ook voor verbonden diensten:** GitHub, Linear, Spotify en Strava. Je verbindt ze elk zelf en kunt de verbinding op elk moment verbreken in Instellingen > Extensies.
- **Je toestemming, voor toegang voor support en supportrapporten:** je staat elk verzoek zelf toe, of verstuurt elk rapport zelf. Je kunt de toegang voor support op elk moment stoppen in Instellingen > Hulp > Toegang voor support. Hetzelfde geldt voor supportmeldingen: je zet ze zelf aan en kunt ze op elk moment uitzetten in Instellingen > Hulp > Toegang voor support.
- **Je toestemming, voor reclamemail:** gidsen, video's en journaalartikelen. Je meldt je aan voor elk onderwerp en kunt je toestemming op elk moment intrekken, zoals beschreven onder „E-mail van ons”. Intrekken heeft geen invloed op eerder verstuurde e-mails.
- **Je toestemming, voor gekoppelde AI-apps:** je koppelt elke AI-app zelf, kiest wat ze mag zien en kiest elke activiteitnaam die je deelt. Het toegangslogboek maakt hier deel van uit, zodat je kunt zien waar elke app om heeft gevraagd. Je kunt je toestemming op elk moment intrekken door een soort uit te zetten, een app te pauzeren, alle apps te pauzeren of er een te ontkoppelen in Instellingen > Privacy > Gekoppelde AI-apps. Intrekken heeft geen invloed op wat een app eerder heeft ontvangen.
- **Wettelijke verplichtingen:** waar we gegevens volgens de wet moeten bewaren of bekendmaken, ook om te kunnen aantonen dat je toestemming voor e-mail hebt gegeven.

## Dienstverleners {#service-providers}

We maken gebruik van de volgende aanbieders om Cadence te laten draaien. Elk verwerkt gegevens alleen om zijn dienst aan ons te leveren, onder zijn eigen privacybeleid:

- **Clerk**: inloggen en accountbeheer (e-mailadres, naam, gebruikersnaam, profielfoto, identificatiecode van het Apple- of Google-account, accountinstellingen) en vanaf versie 0.15.0 het inloggen van de AI-apps die je koppelt en de controle van hun toegangstokens. [Privacybeleid van Clerk](https://clerk.com/privacy)
- **Supabase**: onze database, bestandsopslag en serverfuncties (de gesynchroniseerde gegevens van je account en versleutelde foto's als Cloudsynchronisatie aan staat, publieke versleutelingssleutels, Cadence Pro-status, toegang voor support en rapporten, e-mailkeuzes en verzending, pushadressen voor supportmeldingen, gekoppelde AI-apps, hun toegangslogboek en de namen die je ermee deelt, het verwijderen van accounts). [Privacybeleid van Supabase](https://supabase.com/privacy)
- **PostHog**: productanalyse, zoals hierboven beschreven, in zijn EU-cloud. [Privacybeleid van PostHog](https://posthog.com/privacy)
- **Sentry**: crashrapporten en diagnostiek, zoals hierboven beschreven. [Privacybeleid van Sentry](https://sentry.io/privacy/)
- **Expo**: app-updates en prestatiemetingen, zoals hierboven beschreven, en de hosting van de webapp op `app.cadence.day`, die vanaf versie 0.15.0 ook de verzoeken van gekoppelde AI-apps aan onze server doorgeeft. De hosting van Expo draait op Cloudflare. Vanaf versie 0.15.0 verstuurt de pushdienst van Expo ook supportmeldingen, als je ze aanzet (het pushadres van je iPhone en de zin van de melding). [Privacybeleid van Expo](https://expo.dev/privacy)
- **RevenueCat** (vanaf versie 0.15.0): abonnementsstatus en de checkout op het web, zoals hierboven beschreven (accountidentificatie, aankoopgegevens en op het web je e-mailadres en een eventuele kortingscode). [Privacybeleid van RevenueCat](https://www.revenuecat.com/privacy)
- **Stripe** (vanaf versie 0.15.0): verwerkt de betaling als je je op het web abonneert, zoals hierboven beschreven (je betaalgegevens en de gegevens van je factuuradres). [Privacybeleid van Stripe](https://stripe.com/privacy)
- **Resend**: bezorging van e-mail, zoals beschreven onder „E-mail van ons” (je e-mailadres en de e-mails die we je sturen). [Privacybeleid van Resend](https://resend.com/legal/privacy-policy)
- **Apple**: de App Store en In-App Aankopen, Log in met Apple, Apple Push Notification service (voor supportmeldingen, als je ze aanzet), Agenda, Apple Gezondheid, Apple Kaarten en iCloud-back-up, onder je overeenkomst met Apple.
- **Google**: Log in met Google, als je dat gebruikt, onder je overeenkomst met Google.

**GitHub, Linear, Spotify en Strava** zijn niet onze dienstverleners. Als je er een verbindt, leest je iPhone uit je account daar, onder je eigen overeenkomst met die dienst. Wij sturen hun niets van wat je in Cadence vastlegt. Onze serverfunctie voor het inloggen bij GitHub en Linear draait bij Supabase.

**De AI-apps die je koppelt** zijn ook niet onze dienstverleners. Het bedrijf dat elk van hen beheert, ontvangt wat Cadence eraan teruggeeft, onder je eigen overeenkomst met dat bedrijf.

## Internationale doorgifte van gegevens {#international-data-transfers}

We streven ernaar je gegevens in de Europese Unie te laten verwerken, onze belangrijkste markt. Onze productanalyse wordt bijvoorbeeld opgeslagen in de EU-cloud van PostHog in Frankfurt, Duitsland. Sommige van onze aanbieders zijn gevestigd in of gebruiken infrastructuur in andere landen. Clerk, Sentry, Expo, RevenueCat, Resend en Stripe zijn bijvoorbeeld Amerikaanse bedrijven. We bedienen ook gebruikers in de Verenigde Staten en in Azië (Singapore), dus je gegevens kunnen ook daar worden verwerkt.

Wanneer persoonsgegevens uit de EU buiten de EU worden doorgegeven, geven onze aanbieders in hun eigen openbare documentatie aan dat zij de doorgifte als volgt beschermen:

- **Clerk**: EU-modelcontractbepalingen (Standard Contractual Clauses) en zelfcertificering onder het EU-VS Data Privacy Framework ([DPA van Clerk](https://clerk.com/legal/dpa)).
- **Supabase**: EU-modelcontractbepalingen ([DPA van Supabase](https://supabase.com/legal/dpa)).
- **Sentry**: het EU-VS Data Privacy Framework, met EU-modelcontractbepalingen als terugvaloptie ([DPA van Sentry](https://sentry.io/legal/dpa/)).
- **Expo**: het EU-VS Data Privacy Framework, en modelcontractbepalingen of andere passende mechanismen waar dat vereist is ([Privacybeleid van Expo](https://expo.dev/privacy)).
- **RevenueCat**: EU-modelcontractbepalingen ([DPA van RevenueCat](https://www.revenuecat.com/dpa)).
- **Stripe**: het EU-U.S. Data Privacy Framework ([Privacybeleid van Stripe](https://stripe.com/privacy)).
- **Resend**: de modelcontractbepalingen van de EU en certificering onder het EU-U.S. Data Privacy Framework ([Resend en de AVG](https://resend.com/security/gdpr), [DPA van Resend](https://resend.com/legal/dpa)).
- **PostHog**: gegevens worden opgeslagen in de EU-cloud ([AVG-gids van PostHog](https://posthog.com/docs/privacy/gdpr-compliance)).

Als je GitHub, Linear, Spotify of Strava verbindt, neemt je iPhone rechtstreeks contact op met die dienst. Die kan het verzoek buiten de EU verwerken, bijvoorbeeld in de Verenigde Staten, onder haar eigen privacybeleid. Hetzelfde geldt voor het bedrijf dat een AI-app beheert die je koppelt, en voor wat het van Cadence ontvangt. Verzoeken van AI-apps gaan via de hosting van Expo, die op het netwerk van Cloudflare draait en ze buiten de EU kan verwerken.

Je kunt ons om meer informatie over deze waarborgen vragen via [admin@cadence.day](mailto:admin@cadence.day).

## Gegevensbeveiliging {#data-security}

- Al het verkeer tussen de App en onze servers is tijdens het transport versleuteld met TLS.
- Onze databaseprovider versleutelt opgeslagen gegevens in rust.
- **Activiteitnamen, notitietekst en foto's in notities zijn end-to-end versleuteld** met AES-256-GCM: ze worden op je apparaat versleuteld voordat ze worden bewaard of geüpload, en alleen je apparaten hebben de privésleutels die nodig zijn om ze te lezen. Wij kunnen ze niet lezen.
- **Andere gegevens zijn niet end-to-end versleuteld**: dit omvat de tijden van je tijdblokken, activiteitkleuren, trackeritems, je accountgegevens en alle andere gegevens die hierboven niet als versleuteld zijn genoemd. Op onze servers worden ze beschermd door toegangscontroles en de hierboven beschreven versleuteling in rust. Locatiegeschiedenis en Gezondheidsmetingen bereiken onze servers nooit; op je iPhone worden ze beschermd door de eigen bestandsbescherming van iOS.
- Je privésleutels voor versleuteling worden bewaard in de beveiligde opslag van je iPhone (de Keychain). Om je gegevens op een ander apparaat te gebruiken, koppel je het: het nieuwe apparaat toont een QR-code, een apparaat dat je sleutels al heeft scant die, en jij bevestigt dat beide apparaten hetzelfde veiligheidsnummer tonen. Sleutels worden nooit naar ons gestuurd in een vorm die wij kunnen lezen.

## Je rechten en keuzes {#your-rights-and-choices}

Je kunt:

- je gegevens op elk moment **bekijken en corrigeren** in de App.
- **je gegevens op je iPhone houden** door Cloudsynchronisatie uit te laten, of op elk moment stoppen met synchroniseren.
- **Agenda, Locatie of Gezondheid uitzetten** in Instellingen > Extensies, en je toestemming intrekken in de iOS-instellingen of de Gezondheid-app.
- **GitHub, Linear, Spotify of Strava loskoppelen** in Instellingen > Extensies, en de toegang van Cadence verwijderen in je account daar.
- **AI-apps pauzeren of ontkoppelen**, wijzigen wat elk ervan mag zien en zien waar elk om heeft gevraagd, in Instellingen > Privacy > Gekoppelde AI-apps.
- **Reclamemail stoppen** met de afmeldlink in zo'n e-mail, de schakelaars in Instellingen of de pagina met e-mailvoorkeuren.
- losse items en foto's, je locatiegeschiedenis of je gezondheidsgeschiedenis in de App **verwijderen**.
- je gegevens **exporteren**:
  - **Instellingen > Algemeen > Exporteer alle gegevens** slaat je activiteiten, tijdblokken, notities, trackers en trackeritems van je iPhone leesbaar op (de App ontsleutelt ze voor het bestand op je iPhone). Als je foto's in notities hebt, is het bestand een ZIP die ook de foto's bevat, op je iPhone ontsleuteld, en een lijst van elke foto die niet kon worden meegenomen (bijvoorbeeld een foto die nog niet naar deze iPhone is gedownload). Het bestand wordt op je iPhone gemaakt en aan het deelvenster van iOS doorgegeven; wij ontvangen geen kopie.
  - **Instellingen > Extensies > Exporteer alle extensiegegevens** slaat je locatie- en Gezondheidsgeschiedenis op in een bestand dat is beveiligd met een wachtwoordzin die je zelf kiest, en dat je op een andere iPhone kunt importeren. Wij kunnen de wachtwoordzin niet herstellen.
- **Je account verwijderen** (zie hieronder).
- **Ons vragen** je gegevens in te zien, te corrigeren, te exporteren of te verwijderen, of het gebruik ervan te beperken of ertegen bezwaar te maken. Een kopie van de gegevens in je Cadence-account bevat je gekoppelde AI-apps onder de sleutel `ai_apps`: elke koppeling en haar instellingen, de namen die je deelt en het toegangslogboek. Je hebt ook het recht een klacht in te dienen bij een gegevensbeschermingsautoriteit.

Neem contact met ons op om een van deze rechten uit te oefenen: [admin@cadence.day](mailto:admin@cadence.day) of [dev@cadence.day](mailto:dev@cadence.day).

Kantooradres: 2 Danziger Str, Berlin 10435, Duitsland

## Account verwijderen {#account-deletion}

Je kunt je account verwijderen in de App: **Instellingen > Account > Account verwijderen** (hiervoor is een verbinding nodig). Wanneer je bevestigt:

1. Je inlogaccount, inclusief je profielfoto, wordt **onmiddellijk** van onze servers en uit Clerk verwijderd, zodat je niet meer kunt inloggen.
2. Je bestanden in onze opslag, inclusief **foto's die je aan notities toevoegde**, worden **onmiddellijk verwijderd** en kunnen niet worden hersteld.
3. De rest van de gegevens in je Cadence-account wordt **gepland voor definitieve verwijdering 7 dagen later**.
4. De App logt je uit.

De gegevens die na 7 dagen worden verwijderd, omvatten je abonnementsstatus, alle supportverzoeken, -weergaven en -rapporten, je e-mailkeuzes, hun geschiedenis en onze vastlegging van de e-mails die voor je in de wachtrij zijn gezet of verstuurd, en je gekoppelde AI-apps, de namen die je ermee deelt en hun toegangslogboek. Vanaf het moment dat je bevestigt, worden gekoppelde AI-apps geweigerd. We vragen RevenueCat ook zijn gegevens over jou te verwijderen. **Het verwijderen van je account zegt een Cadence Pro-abonnement niet op**: als je je in de iPhone-App hebt geabonneerd, zeg het dan op in de instellingen van je Apple-account, anders blijft Apple je belasten. Apple houdt zijn eigen administratie van je aankopen bij. Als je je op het web hebt geabonneerd, zeg het dan op in Instellingen > Abonnement voordat je je account verwijdert. Stripe houdt zijn eigen administratie van je betalingen bij.

Het verwijderen van een account kan vanuit de App niet ongedaan worden gemaakt. Gegevens die alleen op je iPhone staan (inclusief locatie- en Gezondheidsgeschiedenis) staan niet op onze servers; om ze van je iPhone te verwijderen, verwijder je de App. Kopieën in je eigen iPhone-back-ups worden door Apple beheerd onder je Apple-account. Zonder account verwijdert **Instellingen > Verwijder gegevens op deze iPhone** je gegevens uit de App.

## Bewaartermijnen {#data-retention}

- **Gegevens op je iPhone** blijven daar totdat je ze verwijdert, de App verwijdert of het apparaat wist.
- **Gegevens in je Cadence-account** worden bewaard zolang je account bestaat en worden verwijderd zoals beschreven onder Account verwijderen. Een foto die je in de App verwijdert, wordt uit de opslag verwijderd zodra de verwijdering onze servers bereikt.
- **Agenda-afspraken** en wat de App uit **GitHub, Linear, Spotify en Strava** leest, worden door de App helemaal niet opgeslagen.
- **Je logins bij verbonden diensten** blijven in de Keychain van je iPhone totdat je de verbinding verbreekt, uitlogt of je account verwijdert. Als je de App verwijdert zonder dat te doen, kan iOS ze op de iPhone bewaren; de App verwijdert ze de eerste keer dat ze na een nieuwe installatie een verbonden dienst gebruikt.
- **Je abonnementsstatus** wordt bewaard zolang je account bestaat. De berichten die we van RevenueCat ontvangen, worden na 90 dagen verwijderd.
- **Gekoppelde AI-apps:** elke koppeling en haar instellingen worden bewaard totdat je je account verwijdert. De namen die je deelt, worden verwijderd zodra geen enkele gekoppelde app namen meer mag zien. Het toegangslogboek wordt na 90 dagen verwijderd.
- **Je e-mailkeuzes, hun geschiedenis en onze vastlegging van e-mails aan jou** worden bewaard zolang je account bestaat, ook nadat je je hebt afgemeld, en worden samen met de rest van je accountgegevens verwijderd.
- **De logboeken van Resend** over e-mails worden door Resend bewaard volgens zijn eigen bewaartermijnen; het noemt 30 dagen voor e-mail- en logboekgegevens bij zijn Free-, Pro- en Scale-abonnementen ([Resend security](https://resend.com/security)).
- **Pushadressen voor supportmeldingen** worden verwijderd als je ze uitzet, uitlogt of je account verwijdert (met de uitzondering die onder „Meldingen” wordt beschreven), en in elk geval zodra de App ze 120 dagen niet heeft bevestigd.
- **Supportrapporten** worden na 30 dagen verwijderd. **Supportverzoeken, en de lijst van wat support heeft geopend,** worden na 12 maanden verwijderd.
- **Analyses, crashrapporten en prestatiegegevens** worden door PostHog, Sentry en Expo bewaard gedurende de bewaartermijn die voor ons account bij elke aanbieder is ingesteld, en daarna verwijderd.
- We kunnen informatie langer bewaren wanneer de wet dat vereist.

## Privacy van kinderen {#childrens-privacy}

De App is niet bedoeld voor kinderen onder de 16 jaar. Wij verzamelen of bewaren niet bewust persoonsgegevens van kinderen.

## Rechtsgebied {#jurisdiction}

Op dit Privacybeleid is het recht van Duitsland van toepassing. Alle geschillen vallen onder de exclusieve rechtsmacht van de rechtbanken in Berlijn, Duitsland.

## Wijzigingen in dit beleid {#changes-to-this-policy}

We werken dit beleid bij wanneer de App de manier waarop ze met gegevens omgaat verandert. De datum "Laatst bijgewerkt" bovenaan laat zien wanneer het voor het laatst is gewijzigd. Wanneer een wijziging ingrijpend is (bijvoorbeeld een nieuw soort gegevens of een nieuwe dienstverlener), laten we het je in de App of per e-mail weten voordat die ingaat. Eerdere versies zijn op aanvraag verkrijgbaar via [admin@cadence.day](mailto:admin@cadence.day).

**Wat er op 26.12.2026 is veranderd, voor versie 0.15.0:** deze versie voegt het abonneren op Cadence Pro op het web toe, via de checkout van RevenueCat, met Stripe als nieuwe dienstverlener die de betaling verwerkt, en wat elk van beiden ontvangt, inclusief het e-mailadres en een eventuele kortingscode die je invult; en gekoppelde AI-apps: wat ze wel en niet kunnen lezen, de namen die je kunt delen en die leesbaar worden bewaard, inloggen via Clerk, de AI-aanbieder, de hosting van Expo (op Cloudflare) als nieuwe partij die verzoeken doorgeeft, het toegangslogboek en zijn 90 dagen, pauzeren, ontkoppelen, exporteren en verwijderen; en supportmeldingen, die je zelf aanzet: het pushadres dat we dan bewaren, de pushdienst van Expo en de Apple Push Notification service als manier waarop ze worden verzonden, en wanneer het adres wordt verwijderd. Het gedeelte over meldingen zegt niet langer dat de App geen pushtoken aanvraagt. Versie 0.14.0 is niet uitgebracht: wat de vermelding hieronder voor die versie beschrijft, komt in versie 0.15.0, en dit beleid zegt nu overal „vanaf versie 0.15.0”.

**Wat er op 26.12.2026 is veranderd:** deze versie voegt e-mail toe: een welkomstmail voor nieuwe accounts, reclamemail die je alleen krijgt als je je aanmeldt, de vastlegging van je keuze die we bewaren, en Resend als nieuwe dienstverlener die deze e-mails bezorgt.

**Wat er op 25.12.2026 is gewijzigd, voor versie 0.14.0:** deze versie voegt het Cadence Pro-abonnement toe, met RevenueCat als nieuwe dienstverlener en wat die ontvangt; toegang voor support, die je voor een beperkte tijd toestaat; en supportrapporten, die je zelf verstuurt. Niets hiervan geldt in eerdere versies van de App.

**Wat er ook op 25.12.2026 is gewijzigd:** deze versie voegt GitHub, Spotify en Strava toe, die je vanaf de volgende versie van de App kunt verbinden, en zegt meer over Linear: wat het leest, hoe het inloggen werkt en wat elke dienst te weten komt. Wat de App uit deze diensten leest, wordt aan jou getoond, nooit opgeslagen en nooit naar ons gestuurd. Ze verbinden is optioneel.

**Wat er op 15.12.2026 is gewijzigd:** deze versie voegt de extensies Agenda, Locatie en Apple Gezondheid toe zoals ze in Cadence 0.12.0 verschijnen (Locatie leest je positie nu één keer wanneer je een uur logt, alleen Tijdens gebruik van de app; Apple Gezondheid leest de genoemde soorten; locatie- en Gezondheidsgeschiedenis zijn uitgesloten van back-ups); foto's in notities, hun versleuteling en hun plaats in je export en bij het verwijderen van je account; het gebruik van Cadence zonder account; inloggen met een gemailde code en met Google; gebruiksanalyse via PostHog beschreven zoals die draait; crashrapporten via Sentry; en een export die op je iPhone wordt gemaakt en je foto's bevat.

**Wat er op 14.11.2026 is gewijzigd:** deze versie beschrijft lokale opslag en Cloudsynchronisatie, Locatie en Apple Gezondheid, toegang tot camera en foto's, PostHog, Sentry en Expo, welke gegevens end-to-end versleuteld zijn, het verwijderen van accounts, de rechtsgronden waarop we ons baseren en internationale doorgifte van gegevens; en verwijdert RevenueCat, dat de App op dat moment niet gebruikte.

</div>
