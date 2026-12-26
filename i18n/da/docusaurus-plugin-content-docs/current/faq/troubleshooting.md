# Fejlfinding {#troubleshooting}

## Mine data er ikke på min anden enhed {#my-data-isnt-on-my-other-device}

Tjek tre ting:

1. **Synkronisering i skyen** er slået til på begge enheder (Indstillinger → Generelt). Når den er slået fra, bliver data på den iPhone, hvor de blev registreret.
2. Begge enheder er logget ind på den **samme konto**.
3. Den nye enhed er **tilknyttet**, så den kan læse aktivitetsnavne og noter (Indstillinger → Kryptering → Tilknyt ny enhed).

Synkronisering mellem flere enheder er stadig under udvikling, så en ændring, der er lavet på to enheder samtidig, vises måske ikke på begge. Se [Synkronisering i skyen og enheder](/da/docs/faq/sync-and-devices).

## Synkroniseringen kunne ikke gennemføres {#sync-could-not-finish}

Indstillinger → Generelt viser, hvor mange poster der stadig venter. Tjek din forbindelse, og tryk på **Synkroniser igen**. Imens er dine data i sikkerhed på din iPhone.

## Jeg ser ”Kan ikke dekrypteres” {#i-see-unable-to-decrypt}

Denne enhed har ikke den nøgle, teksten blev krypteret med. Tilknyt den til en enhed, der har dine data. Se [Kryptering og sikkerhed](/da/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## Jeg kan ikke logge ind {#i-cant-sign-in}

- Brug den samme metode, som du oprettede kontoen med (Apple, Google eller e-mail).
- Med e-mail beder du om en kode og indtaster den kode, vi sender dig.
- Tjek din forbindelse: Indlogning kræver altid en.

## Kortet eller aflæsningerne fra Sundhed er tomme {#the-map-or-health-readings-are-empty}

- Tjek, at **Lokation** eller **Sundhed** er slået til under Indstillinger → Udvidelser.
- Lokation gemmes kun for de timer, du registrerer, mens den er slået til og tilladt.
- For Sundhed: tjek **Sundhed → Deling → Apps → Cadence**.

Se [Lokation og Sundhed](/da/docs/faq/location-health).

## Tidspunkterne ser forkerte ud {#times-look-wrong}

Tjek **Indstillinger → Generelt → Tidsvisning** og **Ugen starter**.

## Jeg kan ikke slette min konto {#i-cant-delete-my-account}

Slet den under **Indstillinger → Konto → Slet konto**, med forbindelse til nettet. Hvis det mislykkes, så skriv til [admin@cadence.day](mailto:admin@cadence.day).

## Eksporten indeholder ikke alt {#export-doesnt-contain-everything}

**Eksporter alle data** (Indstillinger → Generelt) eksporterer det, der ligger på denne iPhone. Når synkronisering i skyen er slået til, kan der mangle historik, som stadig downloades; filen angiver, hvilke tabeller der er ufuldstændige. Lokations- og sundhedshistorik eksporteres separat under **Indstillinger → Udvidelser → Eksporter alle udvidelsesdata**.

## Hjælp i appen {#getting-help-in-the-app}

Fra version 0.14.0 har brugere, der er logget ind, **Indstillinger → Hjælp** med to muligheder. Begge er helt op til dig.

**Send en rapport.** Tryk på **Forbered en rapport**. Du ser hele rapporten, før du trykker på **Send til support**: oplysninger om appen og systemet, tilstanden af synkronisering i skyen, om hvert aktivitetsnavn var synligt (aldrig selve navnet) og de seneste fejlmeddelelser. Læs fejlmeddelelserne, før du sender. Du får en rapportkode, som du kan give til support. Rapporten slettes efter 30 dage.

**Supportadgang.** Hvis du beder om hjælp, kan support bede om at se din app. Anmodningen vises i appen, og intet vises, medmindre du trykker på **Tillad i 1 time**. Du kan forlænge til 4 eller 24 timer, eller trykke på **Stop nu**, under **Indstillinger → Hjælp → Supportadgang**. Visningen er skrivebeskyttet og redigeret: Support ser dine aktiviteters farver og ikoner, de tidspunkter, du har registreret de seneste 14 dage, og tekniske oplysninger som synkroniseringsstatus. Support kan ikke se aktivitetsnavne, noter eller det, du har skrevet i moduler, og kan ikke ændre noget. [Privatlivspolitikken](/da/docs/legal/privacy) har den fulde liste.

## Nogle ældre dage eller funktioner er låst {#some-older-days-or-features-are-locked}

Se [Cadence Pro](./cadence-pro.md) for den gratis plans grænser (fra version 0.14.0). Hvis du har abonneret og stadig ser dem, så tryk på **Indstillinger → Abonnement → Gendan køb**.

## Hvordan melder jeg en fejl? {#how-do-i-report-a-bug}

Skriv til [admin@cadence.day](mailto:admin@cadence.day) med, hvad der skete, hvad du forventede, din iPhone-model og appversionen (Indstillinger → Om og juridisk), eller skriv i [Cadence Discord](https://discord.gg/cW9gCRA6Kn).
