<div class="legal-bg">

# Privacybeleid voor de Cadence-app voor visuele tijdregistratie {#privacy-policy-for-cadence-visual-time-tracking-app}

_Ingangsdatum: 24.12.2026_

_Laatst bijgewerkt: 25.12.2026_

Cadence ("wij", "ons" of "onze") zet zich in voor de bescherming van je privacy. Dit Privacybeleid beschrijft welke informatie de Cadence-app (de "App", verspreid via de Apple App Store) en de Cadence-webapp verzamelen, waar die wordt opgeslagen, wie haar verwerkt en welke keuzes je hebt. We hanteren een terughoudende aanpak: we verzamelen alleen wat de App nodig heeft om te werken en om te kunnen worden verbeterd.

## Samenvatting {#summary}

- Je tijdblokken, activiteiten, notities en trackers worden opgeslagen **op je iPhone**. Het kopiëren ervan naar je Cadence-account ("Cloudsynchronisatie") staat **standaard uit** en je kunt het op elk moment aan- of uitzetten.
- Je kunt de App gebruiken **zonder account**. Met een account maken je login, je account en je versleutelingssleutels gebruik van onze servers, ook als Cloudsynchronisatie uit staat.
- **Activiteitnamen, notitietekst en foto's in notities worden op je apparaat versleuteld** voordat ze worden bewaard of geüpload. Andere gegevens, zoals de tijden die je logt, zijn niet end-to-end versleuteld.
- **Agenda, Locatie en Apple Gezondheid zijn optionele extensies.** Wat zij lezen blijft op je iPhone en wordt **nooit naar ons geüpload**.
- **Je kunt GitHub, Linear, Spotify of Strava verbinden, als je dat wilt.** Je iPhone leest dan rechtstreeks uit je account daar. Cadence kan daarin niets wijzigen, en wat er wordt gelezen wordt **aan jou getoond, nooit opgeslagen en nooit naar ons gestuurd**.
- **Als je een abonnement op Cadence Pro neemt**, verwerkt Apple de betaling. Wij ontvangen nooit je kaartgegevens. RevenueCat laat de App weten of je abonnement actief is.
- **Onze support kan alleen een beperkt overzicht van je account zien als je dat toestaat**, voor een beperkte tijd, en nooit je activiteitnamen of notities.
- We gebruiken een klein aantal dienstverleners (hieronder vermeld). We verkopen je gegevens niet, gebruiken ze niet voor advertenties en volgen je niet in andere apps en op andere websites.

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
- vanaf versie 0.14.0 je Cadence Pro-status, en toegang voor support of een supportrapport als je die toestaat of verstuurt (zie hieronder).

## Informatie die we verzamelen {#information-we-collect}

### Accountgegevens {#account-information}

Wanneer je een account aanmaakt, verwerkt onze authenticatieprovider Clerk je e-mailadres, je naam (als je die opgeeft, of als die afkomstig is van Apple of Google wanneer je daarmee inlogt), je gebruikersnaam, je profielfoto (als je er een toevoegt, of de foto die Google levert wanneer je met Google inlogt) en de identificatiecode van het Apple- of Google-account waarmee je inlogt. Je kunt inloggen met **Log in met Apple**, **Log in met Google** of **je e-mailadres**: we mailen je een eenmalige code om in te loggen (accounts die al een wachtwoord hebben, kunnen dat ook gebruiken). Met Log in met Apple kun je je e-mailadres voor ons verborgen houden. Wij ontvangen je Apple- of Google-wachtwoord niet. Ook slaan we bij Clerk kleine accountinstellingen op, zoals of je de introductie hebt afgerond, de laatste App-versie die je gebruikte en of je de webapp gebruikt.

### Je tijdregistratiegegevens {#your-time-tracking-content}

- **Activiteiten**: naam, kleur en volgorde. **Activiteitnamen worden op je apparaat versleuteld.**
- **Tijdblokken**: de begin- en eindtijd van elk gelogd uur en bij welke activiteit het hoort. Deze zijn **niet** end-to-end versleuteld.
- **Notities**: **notitietekst wordt op je apparaat versleuteld.** Het tijdstip waarbij een notitie hoort, niet.
- **Foto's in notities** (maximaal vier per notitie, gekozen uit je fotobibliotheek): **versleuteld op je apparaat voordat ze het verlaten**, met een sleutel die alleen je gekoppelde apparaten hebben. De locatie- en cameragegevens die in een foto zijn opgeslagen, worden eerst verwijderd. De App uploadt het versleutelde bestand alleen naar een privéopslagruimte in je Cadence-account als Cloudsynchronisatie aan staat; wij kunnen het niet openen. Wat wij kunnen zien is technisch: de bestandsgroottes, de breedte en hoogte van de foto, de plaats in de notitie en het tijdstip van toevoegen. De beschrijving van de foto (alt-tekst) is versleuteld zoals notitietekst.
- **Trackers en trackeritems**, inclusief modules (bijvoorbeeld stemming of energie) en momenten (bijvoorbeeld een filmtitel, een beoordeling en wat je erover schreef): **niet** end-to-end versleuteld.

Deze inhoud blijft op je iPhone, tenzij Cloudsynchronisatie aan staat (of je de webapp gebruikt, die haar uit je account leest).

### Cadence Pro-abonnement {#cadence-pro-subscription}

Dit geldt vanaf versie 0.14.0 van de App.

- **Apple** verkoopt het abonnement en verwerkt de betaling, onder je overeenkomst met Apple. Wij ontvangen je kaart- of bankgegevens niet.
- **RevenueCat** controleert de aankoop bij Apple en laat de App en onze servers weten of Cadence Pro actief is. RevenueCat ontvangt je **Cadence-accountidentificatie** en je **aankoopgegevens** van Apple: het product, de prijs, de valuta en het App Store-land, de data van aankoop, verlenging, verlopen, opzegging of terugbetaling, en of je in een gratis proefperiode zit. Zoals bij elke internetverbinding ontvangt het ook je IP-adres en technische gegevens zoals de versies van de App en het besturingssysteem. Wanneer je bent ingelogd zonder actief abonnement, vraagt de App RevenueCat toch of er een aankoop is, dus ook dan ontvangt RevenueCat je accountidentificatie.
- Wij sturen RevenueCat **niet** je naam, je e-mailadres of iets van wat je in Cadence vastlegt, en we gebruiken het niet voor advertenties.
- **Op onze servers** bewaren we, met je accountidentificatie, de status van je abonnement: het product, de winkel, of het actief is, een proefperiode, wordt verlengd of is opgezegd, de bijbehorende data en de link om het te beheren. We bewaren ook de berichten die RevenueCat ons stuurt over wijzigingen daarin. Daarin staat de prijs niet.
- Als je de App zonder account gebruikt, kun je geen abonnement nemen en neemt de App geen contact op met RevenueCat.

### Toegang voor support en supportrapporten (optioneel) {#support-access-and-support-reports-optional}

Dit geldt vanaf versie 0.14.0 van de App, en alleen als je een account hebt. Het is er zodat wij je kunnen helpen bij een probleem.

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

### Camera en foto's {#camera-and-photos}

- **Camera**: om de QR-code te scannen wanneer je een nieuw apparaat koppelt aan je versleutelingssleutels, en om een profielfoto te maken als je daarvoor kiest.
- **Fotobibliotheek**: om een profielfoto te kiezen en om foto's aan je notities toe te voegen. De App leest alleen de foto's die je kiest; ze slaat niets op in je fotobibliotheek.

De App heeft geen toegang tot je contacten of microfoon en neemt geen geluid op.

### Meldingen {#notifications}

De optionele dagelijkse herinnering wordt op je iPhone ingepland. De App gebruikt geen pushberichten en vraagt geen pushtoken aan.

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
- Cadence Pro te leveren als je een abonnement neemt, en de beperkingen van het gratis abonnement toe te passen;
- je te helpen wanneer je contact opneemt met support, met de toegang die je toestaat of het rapport dat je verstuurt;
- problemen te vinden en op te lossen, en de App te verbeteren.

We verkopen, verhuren of delen je persoonsgegevens niet voor advertenties of marketing, en we volgen je niet in apps of websites van andere bedrijven. We geven gegevens alleen vrij wanneer de wet dat vereist (bijvoorbeeld om te voldoen aan een geldig gerechtelijk bevel).

## Rechtsgronden {#legal-bases}

Op grond van de Algemene Verordening Gegevensbescherming van de EU (AVG) baseren we ons op deze rechtsgronden:

- **Om de dienst te leveren waarvoor je je hebt aangemeld (uitvoering van een overeenkomst):** je account en login, versleutelingssleutels en het koppelen van apparaten, Cloudsynchronisatie, foto's in notities en de webapp, Cadence Pro en de status van het abonnement, gegevensexport en het verwijderen van je account.
- **Ons gerechtvaardigd belang om Cadence draaiende te houden en te verbeteren:** crashrapporten en diagnostiek (Sentry), productanalyse (PostHog) en prestatiemetingen (Expo). Deze bevatten nooit de inhoud die je vastlegt.
- **Je toestemming:** Agenda, Locatie en Apple Gezondheid. Je zet ze zelf aan, iOS vraagt om je toestemming en je kunt die op elk moment intrekken in Instellingen > Extensies, de iOS-instellingen of de Gezondheid-app. Intrekken heeft geen gevolgen voor wat eerder is vastgelegd; gebruik de verwijderopties om het te wissen.
- **Je toestemming, ook voor verbonden diensten:** GitHub, Linear, Spotify en Strava. Je verbindt ze elk zelf en kunt de verbinding op elk moment verbreken in Instellingen > Extensies.
- **Je toestemming, voor toegang voor support en supportrapporten:** je staat elk verzoek zelf toe, of verstuurt elk rapport zelf. Je kunt de toegang voor support op elk moment stoppen in Instellingen > Hulp > Toegang voor support.
- **Wettelijke verplichtingen:** wanneer we informatie volgens de wet moeten bewaren of verstrekken.

## Dienstverleners {#service-providers}

We maken gebruik van de volgende aanbieders om Cadence te laten draaien. Elk verwerkt gegevens alleen om zijn dienst aan ons te leveren, onder zijn eigen privacybeleid:

- **Clerk**: inloggen en accountbeheer (e-mailadres, naam, gebruikersnaam, profielfoto, identificatiecode van het Apple- of Google-account, accountinstellingen). [Privacybeleid van Clerk](https://clerk.com/privacy)
- **Supabase**: onze database, bestandsopslag en serverfuncties (de gesynchroniseerde gegevens van je account en versleutelde foto's als Cloudsynchronisatie aan staat, publieke versleutelingssleutels, Cadence Pro-status, toegang voor support en rapporten, het verwijderen van accounts). [Privacybeleid van Supabase](https://supabase.com/privacy)
- **PostHog**: productanalyse, zoals hierboven beschreven, in zijn EU-cloud. [Privacybeleid van PostHog](https://posthog.com/privacy)
- **Sentry**: crashrapporten en diagnostiek, zoals hierboven beschreven. [Privacybeleid van Sentry](https://sentry.io/privacy/)
- **Expo**: app-updates en prestatiemetingen, zoals hierboven beschreven. [Privacybeleid van Expo](https://expo.dev/privacy)
- **RevenueCat** (vanaf versie 0.14.0): abonnementsstatus, zoals hierboven beschreven (accountidentificatie en aankoopgegevens). [Privacybeleid van RevenueCat](https://www.revenuecat.com/privacy)
- **Apple**: de App Store en In-App Aankopen, Log in met Apple, Agenda, Apple Gezondheid, Apple Kaarten en iCloud-back-up, onder je overeenkomst met Apple.
- **Google**: Log in met Google, als je dat gebruikt, onder je overeenkomst met Google.

**GitHub, Linear, Spotify en Strava** zijn niet onze dienstverleners. Als je er een verbindt, leest je iPhone uit je account daar, onder je eigen overeenkomst met die dienst. Wij sturen hun niets van wat je in Cadence vastlegt. Onze serverfunctie voor het inloggen bij GitHub en Linear draait bij Supabase.

## Internationale doorgifte van gegevens {#international-data-transfers}

We streven ernaar je gegevens in de Europese Unie te laten verwerken, onze belangrijkste markt. Onze productanalyse wordt bijvoorbeeld opgeslagen in de EU-cloud van PostHog in Frankfurt, Duitsland. Sommige van onze aanbieders zijn gevestigd in andere landen of gebruiken daar infrastructuur. Clerk, Sentry, Expo en RevenueCat zijn bijvoorbeeld Amerikaanse bedrijven. We bedienen ook gebruikers in de Verenigde Staten en in Azië (Singapore), dus je gegevens kunnen ook daar worden verwerkt.

Wanneer persoonsgegevens uit de EU buiten de EU worden doorgegeven, geven onze aanbieders in hun eigen openbare documentatie aan dat zij de doorgifte als volgt beschermen:

- **Clerk**: EU-modelcontractbepalingen (Standard Contractual Clauses) en zelfcertificering onder het EU-VS Data Privacy Framework ([DPA van Clerk](https://clerk.com/legal/dpa)).
- **Supabase**: EU-modelcontractbepalingen ([DPA van Supabase](https://supabase.com/legal/dpa)).
- **Sentry**: het EU-VS Data Privacy Framework, met EU-modelcontractbepalingen als terugvaloptie ([DPA van Sentry](https://sentry.io/legal/dpa/)).
- **Expo**: het EU-VS Data Privacy Framework, en modelcontractbepalingen of andere passende mechanismen waar dat vereist is ([Privacybeleid van Expo](https://expo.dev/privacy)).
- **RevenueCat**: EU-modelcontractbepalingen ([DPA van RevenueCat](https://www.revenuecat.com/dpa)).
- **PostHog**: gegevens worden opgeslagen in de EU-cloud ([AVG-gids van PostHog](https://posthog.com/docs/privacy/gdpr-compliance)).

Als je GitHub, Linear, Spotify of Strava verbindt, neemt je iPhone rechtstreeks contact op met die dienst. Die kan het verzoek buiten de EU verwerken, bijvoorbeeld in de Verenigde Staten, onder haar eigen privacybeleid.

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
- losse items en foto's, je locatiegeschiedenis of je gezondheidsgeschiedenis in de App **verwijderen**.
- je gegevens **exporteren**:
  - **Instellingen > Algemeen > Exporteer alle gegevens** slaat je activiteiten, tijdblokken, notities, trackers en trackeritems van je iPhone leesbaar op (de App ontsleutelt ze voor het bestand op je iPhone). Als je foto's in notities hebt, is het bestand een ZIP die ook de foto's bevat, op je iPhone ontsleuteld, en een lijst van elke foto die niet kon worden meegenomen (bijvoorbeeld een foto die nog niet naar deze iPhone is gedownload). Het bestand wordt op je iPhone gemaakt en aan het deelvenster van iOS doorgegeven; wij ontvangen geen kopie.
  - **Instellingen > Extensies > Exporteer alle extensiegegevens** slaat je locatie- en Gezondheidsgeschiedenis op in een bestand dat is beveiligd met een wachtwoordzin die je zelf kiest, en dat je op een andere iPhone kunt importeren. Wij kunnen de wachtwoordzin niet herstellen.
- **Je account verwijderen** (zie hieronder).
- **Ons vragen** je gegevens in te zien, te corrigeren, te exporteren of te verwijderen, of het gebruik ervan te beperken of daartegen bezwaar te maken. Je hebt ook het recht een klacht in te dienen bij een toezichthoudende autoriteit voor gegevensbescherming.

Neem contact met ons op om een van deze rechten uit te oefenen: [admin@cadence.day](mailto:admin@cadence.day) of [dev@cadence.day](mailto:dev@cadence.day).

Kantooradres: 2 Danziger Str, Berlin 10435, Duitsland

## Account verwijderen {#account-deletion}

Je kunt je account verwijderen in de App: **Instellingen > Account > Account verwijderen** (hiervoor is een verbinding nodig). Wanneer je bevestigt:

1. Je inlogaccount, inclusief je profielfoto, wordt **onmiddellijk** van onze servers en uit Clerk verwijderd, zodat je niet meer kunt inloggen.
2. Je bestanden in onze opslag, inclusief **foto's die je aan notities toevoegde**, worden **onmiddellijk verwijderd** en kunnen niet worden hersteld.
3. De rest van de gegevens in je Cadence-account wordt **gepland voor definitieve verwijdering 7 dagen later**.
4. De App logt je uit.

De gegevens die na 7 dagen worden verwijderd, omvatten je abonnementsstatus en alle supportverzoeken, -weergaven en -rapporten. We vragen RevenueCat ook zijn gegevens over jou te verwijderen. **Het verwijderen van je account zegt een Cadence Pro-abonnement niet op**: zeg het op in de instellingen van je Apple-account, anders blijft Apple je kosten in rekening brengen. Apple houdt zijn eigen overzicht van je aankopen bij.

Het verwijderen van een account kan vanuit de App niet ongedaan worden gemaakt. Gegevens die alleen op je iPhone staan (inclusief locatie- en Gezondheidsgeschiedenis) staan niet op onze servers; om ze van je iPhone te verwijderen, verwijder je de App. Kopieën in je eigen iPhone-back-ups worden door Apple beheerd onder je Apple-account. Zonder account verwijdert **Instellingen > Verwijder gegevens op deze iPhone** je gegevens uit de App.

## Bewaartermijnen {#data-retention}

- **Gegevens op je iPhone** blijven daar totdat je ze verwijdert, de App verwijdert of het apparaat wist.
- **Gegevens in je Cadence-account** worden bewaard zolang je account bestaat en worden verwijderd zoals beschreven onder Account verwijderen. Een foto die je in de App verwijdert, wordt uit de opslag verwijderd zodra de verwijdering onze servers bereikt.
- **Agenda-afspraken** en wat de App uit **GitHub, Linear, Spotify en Strava** leest, worden door de App helemaal niet opgeslagen.
- **Je logins bij verbonden diensten** blijven in de Keychain van je iPhone totdat je de verbinding verbreekt, uitlogt of je account verwijdert. Als je de App verwijdert zonder dat te doen, kan iOS ze op de iPhone bewaren; de App verwijdert ze de eerste keer dat ze na een nieuwe installatie een verbonden dienst gebruikt.
- **Je abonnementsstatus** wordt bewaard zolang je account bestaat. De berichten die we van RevenueCat ontvangen, worden na 90 dagen verwijderd.
- **Supportrapporten** worden na 30 dagen verwijderd. **Supportverzoeken, en de lijst van wat support heeft geopend,** worden na 12 maanden verwijderd.
- **Analyses, crashrapporten en prestatiegegevens** worden door PostHog, Sentry en Expo bewaard gedurende de bewaartermijn die voor ons account bij elke aanbieder is ingesteld, en daarna verwijderd.
- We kunnen informatie langer bewaren wanneer de wet dat vereist.

## Privacy van kinderen {#childrens-privacy}

De App is niet bedoeld voor kinderen onder de 16 jaar. Wij verzamelen of bewaren niet bewust persoonsgegevens van kinderen.

## Rechtsgebied {#jurisdiction}

Op dit Privacybeleid is het recht van Duitsland van toepassing. Alle geschillen vallen onder de exclusieve rechtsmacht van de rechtbanken in Berlijn, Duitsland.

## Wijzigingen in dit beleid {#changes-to-this-policy}

We werken dit beleid bij wanneer de App de manier waarop ze met gegevens omgaat verandert. De datum "Laatst bijgewerkt" bovenaan laat zien wanneer het voor het laatst is gewijzigd. Wanneer een wijziging ingrijpend is (bijvoorbeeld een nieuw soort gegevens of een nieuwe dienstverlener), laten we het je in de App of per e-mail weten voordat die ingaat. Eerdere versies zijn op aanvraag verkrijgbaar via [admin@cadence.day](mailto:admin@cadence.day).

**Wat er op 25.12.2026 is gewijzigd, voor versie 0.14.0:** deze versie voegt het Cadence Pro-abonnement toe, met RevenueCat als nieuwe dienstverlener en wat die ontvangt; toegang voor support, die je voor een beperkte tijd toestaat; en supportrapporten, die je zelf verstuurt. Niets hiervan geldt in eerdere versies van de App.

**Wat er ook op 25.12.2026 is gewijzigd:** deze versie voegt GitHub, Spotify en Strava toe, die je vanaf de volgende versie van de App kunt verbinden, en zegt meer over Linear: wat het leest, hoe het inloggen werkt en wat elke dienst te weten komt. Wat de App uit deze diensten leest, wordt aan jou getoond, nooit opgeslagen en nooit naar ons gestuurd. Ze verbinden is optioneel.

**Wat er op 15.12.2026 is gewijzigd:** deze versie voegt de extensies Agenda, Locatie en Apple Gezondheid toe zoals ze in Cadence 0.12.0 verschijnen (Locatie leest je positie nu één keer wanneer je een uur logt, alleen Tijdens gebruik van de app; Apple Gezondheid leest de genoemde soorten; locatie- en Gezondheidsgeschiedenis zijn uitgesloten van back-ups); foto's in notities, hun versleuteling en hun plaats in je export en bij het verwijderen van je account; het gebruik van Cadence zonder account; inloggen met een gemailde code en met Google; gebruiksanalyse via PostHog beschreven zoals die draait; crashrapporten via Sentry; en een export die op je iPhone wordt gemaakt en je foto's bevat.

**Wat er op 14.11.2026 is gewijzigd:** deze versie beschrijft lokale opslag en Cloudsynchronisatie, Locatie en Apple Gezondheid, toegang tot camera en foto's, PostHog, Sentry en Expo, welke gegevens end-to-end versleuteld zijn, het verwijderen van accounts, de rechtsgronden waarop we ons baseren en internationale doorgifte van gegevens; en verwijdert RevenueCat, dat de App op dat moment niet gebruikte.

</div>
