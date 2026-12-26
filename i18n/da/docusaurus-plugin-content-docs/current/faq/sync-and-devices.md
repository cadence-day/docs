# Synkronisering i skyen og enheder {#cloud-sync--devices}

[Åbn indstillingerne for Generelt i Cadence](https://app.cadence.day/settings/general) ([sådan virker disse links](../intro.md#open-cadence))

Hvor dine data ligger, hvad synkronisering i skyen gør, og hvordan du bruger Cadence på mere end én enhed.

## Hvor er mine data gemt? {#where-is-my-data-stored}

På din iPhone. Cadence opbevarer dine aktiviteter, tidsblokke, noter og trackere i en database på enheden, så appen virker uden forbindelse, og intet skal uploades.

Det er valgfrit at kopiere dine data til din Cadence-konto. Det er det, **synkronisering i skyen** gør.

## Hvad er synkronisering i skyen? {#what-is-cloud-sync}

**Synkronisering i skyen** kopierer dine aktiviteter, noter, trackere og tidsblokke til din Cadence-konto og holder dem opdateret. Du finder den under **Indstillinger → Generelt → Synkronisering i skyen**.

![Indstillinger, Generelt: afsnittet Synkronisering i skyen med kontakten ”Synkroniser til skyen”](/img/app/settings-general-cloud-sync.webp)

Den er **slået fra som standard**.

## Hvad sker der, når synkronisering i skyen er slået fra? {#what-happens-when-cloud-sync-is-off}

Det er ”lokal tilstand”:

- Dine aktiviteter, noter, trackere og tidsblokke **bliver på din iPhone**. De uploades ikke.
- Din **konto, din indlogning og dine krypteringsnøgler bruger stadig Cadences servere**. Du skal stadig have en konto og en forbindelse for at logge ind.
- Nogle indsigter, der beregnes på serveren, kræver, at synkronisering i skyen er slået til.
- Hvis du mister din iPhone, kan vi ikke gendanne data, der kun findes på den. Din iPhones egen sikkerhedskopi (for eksempel iCloud-sikkerhedskopi) indeholder dem stadig.

## Hvad sker der, når jeg slår synkronisering i skyen til? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence beder dig bekræfte.
2. Alt, hvad du registrerede, mens synkroniseringen var slået fra, **uploades** til din konto.
3. Din kontos eksisterende historik **kopieres over på din iPhone**.
4. En skærm med **Synkroniserer dine data** viser forløbet, trin for trin. Du kan trykke på **Fortsæt i baggrunden** og blive ved med at bruge appen.

Bagefter uploades nye ændringer i baggrunden. Intet bliver slettet, og krypteret tekst (aktivitetsnavne og noter) forbliver krypteret præcis som før.

Hvis du er offline, venter synkroniseringen og fortsætter af sig selv, når du er online igen. Hvis noget går galt, er dine data i sikkerhed på din iPhone, og Indstillinger viser, hvor mange poster der stadig venter, med en knap, **Synkroniser igen**.

## Hvad sker der, når jeg slår synkronisering i skyen fra igen? {#what-happens-when-i-turn-cloud-sync-off-again}

Synkroniseringen stopper. **Intet bliver slettet**: Din iPhone beholder alt, og det, der allerede er uploadet, bliver i din konto. Nye ændringer bliver på din iPhone, indtil du slår synkroniseringen til igen.

## Hvorfor slog synkronisering i skyen sig selv til? {#why-did-cloud-sync-turn-itself-on}

Fordi du loggede ind på **Cadences webapp** med den samme konto. Webappen viser kun det, der ligger i din Cadence-konto, så Cadence slår synkronisering i skyen til og fortæller dig det med beskeden ”Synkronisering i skyen er nu slået til”.

Du kan slå den fra igen under **Indstillinger → Generelt**. Webappen holder så op med at vise nye data fra din iPhone.

## Kan jeg bruge Cadence på flere enheder? {#can-i-use-cadence-on-several-devices}

Ja, med synkronisering i skyen slået til og den samme konto på hver enhed. To ting er godt at vide:

- **Tilknyt hver ny enhed først.** Aktivitetsnavne og noter er krypteret med nøgler, der ligger på dine enheder. En ny enhed kan først læse dem, når du har tilknyttet den til en enhed, der allerede har nøglerne, ved at scanne en QR-kode. Se [Kryptering og sikkerhed](/da/docs/faq/encryption).
- **Synkronisering mellem flere enheder er stadig under udvikling.** Regn ikke med, at den holder flere enheder helt ajour endnu. Hvis du redigerer den samme time eller note på to enheder, kan det ske, at den ene ændring ikke vises på den anden.

Lokations- og sundhedshistorik synkroniseres aldrig. Den bliver på den iPhone, der registrerede den. For at flytte den til en ny iPhone bruger du **Indstillinger → Udvidelser → Eksporter data** og **Importer data**.

## Virker Cadence offline? {#does-cadence-work-offline}

Ja. Alt, hvad du registrerer, gemmes først på din iPhone. Med synkronisering i skyen slået til uploades ændringerne, når du er online igen.

## Hvordan sletter jeg mine data? {#how-do-i-delete-my-data}

- **Én post**: slet den i appen.
- **Lokations- eller sundhedshistorik**: **Indstillinger → Udvidelser → Slet lokationshistorik** eller **Slet sundhedshistorik**.
- **Din konto**: **Indstillinger → Konto → Slet konto**. Det opsiger ikke et [Cadence Pro](./cadence-pro.md)-abonnement. Din indlogning fjernes med det samme, og dataene i din Cadence-konto slettes permanent 7 dage senere. Det kan ikke fortrydes.
- **Data på din iPhone**: slet appen. Sletning af kontoen sletter ikke kopien på enheden.

Du kan læse mere i [privatlivspolitikken](/da/docs/legal/privacy).
