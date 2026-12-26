# Kalender {#calendar}

[Åbn Kalender i Cadence](https://app.cadence.day/calendar) ([sådan virker disse links](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Fanen Kalender viser alt, hvad du har registreret, fra månederne i overblik og ned til en enkelt dag. Dens navn i fanelinjen følger den skala, du ser på: **Måned**, **Uge** eller **Dag**.

<HowItWorksClip scene="week" label="Sådan virker det: ugevisningen i Kalender">
  Hver række er en dag og hver kolonne en time. Tryk på en time for at se detaljerne, knib for at skifte mellem Uge og Måned, og tryk på en dato for at åbne den dag.
</HowItWorksClip>

![Kalender med månederne i overblik: hver dag er en række af 24 farvede timer](/img/app/calendar-year.webp)

## Tre skalaer: Måned, Uge, Dag {#three-scales-month-week-day}

- **Måned**: en kompakt liste over uger under månedsnavnene. Hver dag er en tynd række af 24 timer, farvet efter den aktivitet, du registrerede i hver time. Det er den hurtigste måde at se din rytme over måneder.
- **Uge**: de samme rækker, højere, med ugeoverskrifter og ugedage. Timerne langs toppen står som 00, 06, 12, 18 eller som 12-timers angivelser, hvis du har sat **Indstillinger → Generelt → Tidsvisning** til **12 t**.
- **Dag**: én dag som en liste over timer, med en række af ugens datoer øverst.

![Kalender i skalaen Uge: én række pr. dag, én kolonne pr. time](/img/app/calendar-week.webp)

### Skift skala {#switching-scales}

- **Knib**: spred to fingre for at zoome ind (Måned → Uge → Dag), og knib for at zoome ud. Visningen falder på plads på den nærmeste skala, når du slipper.
- **Menu**: brug menuen til skalaen i øverste højre hjørne, og vælg **Måned**, **Uge** eller **Dag**.
- **Tryk på en dato** (ugedagen og tallet) i Uge for at åbne den dag.

### I skalaen Uge {#in-the-week-scale}

- **Tryk på en time** for at se dens detaljer.
- **Stryg til højre på en dag**, og tryk på blyanten for at redigere den i Log.
- **Stryg til venstre på en dag** for at se dine [moduler](/da/docs/features/trackers) ved siden af hver dag. Stryg tilbage for at lukke dem.

## Bevæg dig gennem tiden {#moving-through-time}

- Rul op for at gå længere tilbage. Din historik går så langt tilbage, som du har registreret. Fra version 0.14.0 viser den gratis plan denne måned og de 6 måneder før; [Cadence Pro](../faq/cadence-pro.md) viser det hele, og konti, der allerede fandtes, er undtaget.
- I Dag kan du trække fra skærmens venstre eller højre kant for at gå til forrige eller næste dag.
- Tryk på **I dag** for at springe tilbage til nutiden.

**I dag er altid den nyeste dag.** Cadence registrerer det, der skete, ikke det, der er planlagt, så der er ingen kommende dage at rulle til og ingen planlægning forud.

## I skalaen Dag {#in-the-day-scale}

- **Tryk på en time** for at åbne dens [detaljer](./activity-tracking.md#details-of-an-hour): aktiviteten, trackerposter, noter og widgets fra dine udvidelser.
- På iPhone ligger dine modulkort fra version 0.14.0 i en række over timerne (**Indstillinger → Registrering → Moduler → Dagsskærmen**).
- **Stryg til venstre på en time** for at skrive en note til den.

Se [Sådan registrerer du din tid](/da/docs/features/activity-tracking) og [Noter](/da/docs/features/note-taking).

## Er der en månedsvisning? {#is-there-a-month-view}

Ja: **Måned** er den mest udzoomede skala i Kalender. For en måneds tal kan du bruge fanen **Analyse** og vælge **Måned** som periode. Se [Analyse](/da/docs/features/analytics).

## Hvor åbner appen? {#where-does-the-app-open}

**Indstillinger → Generelt → Åbn på** afgør, om Cadence åbner på Kalender eller på **Log**.
