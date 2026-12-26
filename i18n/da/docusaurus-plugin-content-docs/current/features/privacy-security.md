# Privatliv og sikkerhed {#privacy--security}

[Åbn indstillingerne for Kryptering i Cadence](https://app.cadence.day/settings/encryption) ([sådan virker disse links](../intro.md#open-cadence))

Sådan gemmer og beskytter Cadence dine data, med almindelige ord. [Privatlivspolitikken](/da/docs/legal/privacy) er den fulde og bindende version.

## Dine data ligger på din iPhone {#your-data-lives-on-your-iphone}

Cadence er lokalt først. Dine aktiviteter, timer, noter og trackere gemmes i en database på din iPhone. Det er valgfrit at kopiere dem til din Cadence-konto: Det er **synkronisering i skyen** (Indstillinger → Generelt), og den er **slået fra som standard**.

Selv når synkronisering i skyen er slået fra, bruger din konto, din indlogning og dine krypteringsnøgler Cadences servere. Se [Synkronisering i skyen og enheder](/da/docs/faq/sync-and-devices).

## Hvad der er krypteret {#what-is-encrypted}

**End-to-end-krypteret** (krypteret på din enhed og kun læsbart på dine enheder):

- aktivitetsnavne;
- notetekst.

**Ikke end-to-end-krypteret**:

- tidspunkterne for de timer, du registrerer, og hvilken aktivitet hver hører til;
- aktiviteternes farver og ikoner;
- poster i moduler og øjeblikke (for eksempel humør eller en filmtitel og en bedømmelse);
- dine kontooplysninger (navn, e-mail, profilbillede).

Når synkronisering i skyen er slået til, sendes disse data over en krypteret forbindelse (TLS) og gemmes af vores databaseudbyder, som krypterer dem på lageret. Kun de end-to-end-krypterede felter kan vi ikke læse.

### Sådan virker krypteringen {#how-the-encryption-works}

- Hver enhed har sine egne nøgler, som opbevares i iPhonens nøglering.
- Tekst krypteres med **AES-256-GCM**. Nøglen til hvert stykke tekst pakkes ind til hver af dine enheder med nøgleaftalen **X25519**, så alle tilknyttede enheder kan læse den.
- Dine enheder offentliggør kun deres **offentlige** nøgler til Cadence. Private nøgler sendes aldrig til os i en form, vi kan læse.
- Ældre formater fra tidligere versioner af appen læses stadig og opgraderes, når det er muligt.

Du kan se dine nøgler, denne enheds fingeraftryk og hvordan det virker under **Indstillinger → Privatliv → Kryptering**.

![Indstillinger, Kryptering: afsnittet ”Denne enhed” med Tilknyt ny enhed](/img/app/settings-encryption.webp)

### Tilknyt en ny enhed {#linking-a-new-device}

En ny enhed kan ikke læse dine krypterede navne og noter, før du tilknytter den:

1. Log ind på den nye enhed. Cadence viser **Tilknyt denne enhed** med en QR-kode.
2. På en enhed, der allerede har dine data, skal du gå til **Indstillinger → Kryptering → Tilknyt ny enhed** og scanne koden.
3. Tjek, at koden på begge enheder er den samme, og tryk derefter på **Bekræft og tilknyt**.

![Tilknyt ny enhed: indsæt koden, eller scan den QR-kode, der vises på den nye enhed](/img/app/encryption-link-new-device.webp)

Hvis du springer tilknytningen over (**Fortsæt uden at tilknytte**), kan krypterede navne og noter fra dine andre enheder vise ”Kan ikke dekrypteres” på den nye enhed, indtil du tilknytter den.

## Udvidelser {#extensions}

Udvidelser er valgfrie og kræver en konto.

**Kalender, Lokation og Apple Sundhed** læser data på din iPhone. Det, de læser, **bliver på din iPhone og uploades aldrig**.

- **Kalender** viser din iPhones kalenderbegivenheder ved siden af dine timer. Cadence gemmer eller ændrer dem ikke.
- **Lokation** gemmer, hvor du var, når du registrerer en time.
- **Apple Sundhed**: Cadence kan læse puls, hvilepuls, pulsvariabilitet, skridt, gå- og løbedistance, cykeldistance, etager, træningsminutter, stå-timer, aktiv energi, søvn, træning og mindful-minutter. Du vælger, hvilke der skal med, i iOS’ tilladelsesark. Den skriver aldrig til Apple Sundhed.

**Linear** forbinder din Linear-konto, kun til læsning, og viser de sager, der er tildelt dig, og som du startede eller afsluttede i en time. Din iPhone spørger Linear direkte; indloggingen går gennem en Cadence-server, som ikke gemmer den.

**Strava, GitHub og Spotify** forbindes på samme måde, kun til læsning; det, din iPhone får fra dem, vises for dig og gemmes ikke. Se [Udvidelser](/da/docs/features/extensions) og [privatlivspolitikken](/da/docs/legal/privacy).

## Supportadgang {#support-access}

Fra version 0.14.0 kan vores support kun se din app, når du har tilladt det, i et begrænset tidsrum. Visningen er skrivebeskyttet og redigeret: ingen aktivitetsnavne, noter eller modulposter. Du kan også sende en rapport, som du først ser i sin helhed. Se [Hjælp i appen](../faq/troubleshooting.md#getting-help-in-the-app).

[Privatlivspolitikken](/da/docs/legal/privacy) har detaljerne. Se også [Lokation og Apple Sundhed](/da/docs/features/extensions).

## Analyse og diagnostik {#analytics-and-diagnostics}

- **PostHog** modtager anonyme brugshændelser fra iPhone-appen (for eksempel at appen er åbnet, eller at en skærm er set) med oplysninger om enhed og appversion. Den modtager aldrig dit indhold, dit navn eller din e-mail.
- **Sentry** modtager en rapport, når appen går ned eller støder på en fejl, herunder en fejl ved kryptering eller dekryptering, uden nøgler, krypterede data eller dit indhold.
- **RevenueCat** (fra version 0.14.0) modtager din kontoidentifikator og dine købsoplysninger for at kunne se, om Cadence Pro er aktivt.
- **Expo** modtager målinger af appens ydeevne, for eksempel starttid.

Vi sælger ikke dine data, viser ikke reklamer og sporer dig ikke på tværs af andre apps.

## Dine valg {#your-controls}

- **Synkronisering i skyen**: slå den til eller fra, når som helst (Indstillinger → Generelt).
- **Kalender, Lokation og Apple Sundhed**: slå dem fra (Indstillinger → Udvidelser). Du kan også slette lokations- og sundhedshistorik dér.
- **Linear**: afbryd den (Indstillinger → Udvidelser → Linear). Gør det, før du sletter appen, for sletning af appen alene fjerner måske ikke indloggingen til Linear.
- **Eksport**: **Eksporter alle data** (Indstillinger → Generelt) gemmer dine aktiviteter, timer, noter og trackere fra din iPhone som en fil (en ZIP-fil, hvis dine noter har billeder). **Eksporter alle udvidelsesdata** (Indstillinger → Udvidelser) gemmer din lokations- og sundhedshistorik i en fil, der er beskyttet af en adgangssætning.
- **Slet din konto**: Indstillinger → Konto → **Slet konto**. Din indlogning fjernes med det samme, og dataene i din Cadence-konto slettes permanent 7 dage senere. Det kan ikke fortrydes. Data på din iPhone fjernes, når du sletter appen.

## Meld et sikkerhedsproblem {#reporting-a-security-issue}

Har du fundet en sårbarhed? Skriv til [admin@cadence.day](mailto:admin@cadence.day) i stedet for at skrive det offentligt, med en beskrivelse og de trin, der kan gentage problemet.
