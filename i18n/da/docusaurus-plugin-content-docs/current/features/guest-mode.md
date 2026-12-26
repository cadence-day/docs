# Sådan bruger du Cadence uden en konto {#using-cadence-without-an-account}

På iPhone kan du begynde at bruge Cadence uden at oprette dig. Tryk på **Fortsæt uden konto** på den første skærm. Alt, hvad du registrerer, bliver på din iPhone. Du kan oprette en konto senere under Indstillinger, hvis du vil have dine data på andre enheder.

Gæstetilstand findes kun på iPhone. Webappen kræver stadig en konto.

## Hvad en gæst kan {#what-a-guest-can-do}

- Registrere timer, tilføje noter og se dem i **Kalender**.
- Vælge et startsæt af aktiviteter under opsætningen og derefter tilføje, omdøbe og fjerne sine egne.

En gæst har fanerne **Log**, **Kalender** og **Indstillinger** samt en **Analyse**-fane, der kun viser en låst forhåndsvisning.

## Gratis grænser {#free-limits}

Fra version 0.14.0 gælder [den gratis plans grænser](../faq/cadence-pro.md) også for gæster: op til 9 aktive aktiviteter, den aktuelle måned og de 6 måneder før i historikken og ingen udvidelser. For at abonnere på Cadence Pro skal du først oprette en konto.

## Hvad en gæst ikke har {#what-a-guest-doesnt-have}

- **Ingen synkronisering.** Intet kopieres til en server, og intet når frem til webappen eller andre enheder.
- **Ingen eksport.** Eksporten i Indstillinger er til konti.
- **Ingen udvidelser.** Lokation og Apple Sundhed er slået fra for gæster.
- **Ingen moduler eller øjeblikke.**
- **Ingen grafer i Analyse og ingen fanen Profil.**
- **Ingen gendannelse.** Dine data findes kun på denne iPhone. Hvis du mister eller udskifter telefonen eller sletter appen, kan de ikke komme tilbage. Cadence kan ikke gendanne dem for dig, fordi det aldrig har haft en kopi.

## Hvor dine data er {#where-your-data-is}

Dine aktiviteter, timer, noter, moduler og øjeblikke ligger i en database på din iPhone. Aktivitetsnavne og notetekst krypteres, før de gemmes, med en nøgle, der bliver på din iPhone. Som andre appdata kan databasen være med i din iPhones egne sikkerhedskopier (for eksempel iCloud-sikkerhedskopi, hvis du bruger den). Om nøglen kommer tilbage, når du gendanner en sikkerhedskopi på en ny iPhone, har vi ikke bekræftet, så du bør ikke stole på det.

En gæst logger ikke ind, så Cadence sender ingen anmodning om indlogning eller konto. Appen sender én slags anmodning: Den henter den offentlige liste over typer af moduler og øjeblikke og de foruddefinerede aktiviteter. Den anmodning indeholder ingen konto og ingen af dine data. Den når vores servere, så ligesom enhver anden anmodning viser den din IP-adresse for dem.

## Slet dine data {#delete-your-data}

**Indstillinger → Slet data på denne iPhone** fjerner dine aktiviteter, timer, noter, moduler og øjeblikke fra denne iPhone. Du bliver bedt om at bekræfte, og det kan ikke fortrydes. Din krypteringsnøgle bliver på iPhone.

## Opret en konto senere {#create-an-account-later}

**Indstillinger → Opret en konto** åbner først en kort forklaring. Hvis du fortsætter, opretter du dig, og så krypterer Cadence dine data igen til din nye konto og kopierer dem til kontoen, så du kan åbne dem på nettet og på andre enheder. Intet på iPhone bliver slettet. Hvis uploaden afbrydes, bliver dine data på iPhone, og Indstillinger tilbyder **Gør opsætningen af synkronisering færdig**, så du kan prøve igen.

Hvis du logger ind på en konto, der allerede har data:

- Cadence beder dig først **tilknytte denne iPhone** til kontoens kryptering. Intet flyttes, før du gør det.
- Cadence overskriver aldrig det, kontoen allerede har. Hvor en time på din iPhone overlapper en time i kontoen, beholdes begge versioner som en synkroniseringskonflikt, og du vælger. Hvis poster overlapper på en måde, den ikke kan løse, flyttes intet, og Cadence siger det.

Du kan læse mere om, hvad Cadence indsamler og deler, i [Privatliv og sikkerhed](./privacy-security.md) og [privatlivspolitikken](../legal/privacy.md).
