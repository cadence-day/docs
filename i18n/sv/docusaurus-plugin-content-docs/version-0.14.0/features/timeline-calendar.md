# Kalender {#calendar}

[Öppna Kalender i Cadence](https://app.cadence.day/calendar) ([så fungerar de här länkarna](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Fliken Kalender visar allt du har loggat, från månader i överblick ner till en enda dag. Dess namn i flikfältet följer den skala du tittar på: **Månad**, **Vecka** eller **Dag**.

<HowItWorksClip scene="week" label="Så fungerar det: veckovyn i Kalender">
  Varje rad är en dag och varje kolumn en timme. Tryck på en timme för att se dess detaljer, nyp för att växla mellan Vecka och Månad och tryck på ett datum för att öppna den dagen.
</HowItWorksClip>

![Kalender med månader i överblick: varje dag är en rad med 24 färgade timmar](/img/app/calendar-year.webp)

## Tre skalor: Månad, Vecka, Dag {#three-scales-month-week-day}

- **Månad**: en kompakt lista över veckor under månadsnamn. Varje dag är en tunn rad med 24 timmar, färgade efter aktiviteten du loggade för varje timme. Det är det snabbaste sättet att se din rytm över månader.
- **Vecka**: samma rader, högre, med veckorubriker och veckodagar. Timmarna längs överkanten visar 00, 06, 12, 18, eller 12-timmarsetiketter om du ställer in **Inställningar → Allmänt → Tidsvisning** på **12 h**.
- **Dag**: en dag som en lista med timmar, med en remsa av veckans datum överst.

![Kalender i skalan Vecka: en rad per dag, en kolumn per timme](/img/app/calendar-week.webp)

### Byta skala {#switching-scales}

- **Nyp**: dra isär två fingrar för att zooma in (Månad → Vecka → Dag) och nyp ihop för att zooma ut. Vyn hakar fast vid närmaste skala när du släpper.
- **Meny**: använd skalmenyn i det övre högra hörnet och välj **Månad**, **Vecka** eller **Dag**.
- **Tryck på ett datum** (veckodagen och numret) i Vecka för att öppna den dagen.

### I skalan Vecka {#in-the-week-scale}

- **Tryck på en timme** för att se dess detaljer.
- **Svep åt höger på en dag** och tryck på pennan för att redigera den i Logg.
- **Svep åt vänster på en dag** för att se dina [moduler](/sv/docs/features/trackers) bredvid varje dag. Svep tillbaka för att stänga dem.

## Röra sig genom tiden {#moving-through-time}

- Rulla uppåt för att gå längre bakåt. Din historik går så långt tillbaka som du har loggat. Från version 0.14.0 visar gratisplanen den här månaden och de 6 månaderna före. [Cadence Pro](../faq/cadence-pro.md) visar allt, och konton som redan fanns är undantagna.
- I Dag drar du från skärmens vänstra eller högra kant för att gå till föregående eller nästa dag.
- Tryck på **I dag** för att hoppa tillbaka till nuet.

**I dag är alltid den nyaste dagen.** Cadence skriver ner det som har hänt, inte det som är planerat, så det finns inga kommande dagar att rulla till och ingen planering i förväg.

## I skalan Dag {#in-the-day-scale}

- **Tryck på en timme** för att öppna dess [detaljer](./activity-tracking.md#details-of-an-hour): aktiviteten, mätarposter, anteckningar och widgetar från dina tillägg.
- På iPhone, från version 0.14.0, ligger dina modulkort i en rad ovanför timmarna (**Inställningar → Spårning → Moduler → Dagsskärmen**).
- **Svep åt vänster på en timme** för att skriva en anteckning till den.

Se [Logga din tid](/sv/docs/features/activity-tracking) och [Anteckningar](/sv/docs/features/note-taking).

## Finns det en månadsvy? {#is-there-a-month-view}

Ja: **Månad** är den mest utzoomade skalan i Kalender. För en månad i siffror använder du fliken **Analys** och väljer **Månad** som period. Se [Analys](/sv/docs/features/analytics).

## Var öppnas appen? {#where-does-the-app-open}

**Inställningar → Allmänt → Öppna på** avgör om Cadence öppnas på Kalender eller på **Logg**.
