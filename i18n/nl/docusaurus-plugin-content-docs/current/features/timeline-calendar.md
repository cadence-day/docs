# Kalender {#calendar}

[Open Kalender in Cadence](https://app.cadence.day/calendar) ([hoe deze links werken](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Het tabblad Kalender toont alles wat je hebt gelogd, van maanden in één oogopslag tot één enkele dag. Het label in de tabbalk volgt de schaal waarnaar je kijkt: **Maand**, **Week** of **Dag**.

<HowItWorksClip scene="week" label="Zo werkt het: de weergave Week van de Kalender">
  Elke rij is een dag en elke kolom een uur. Tik op een uur voor de details, knijp om te schakelen tussen Week en Maand, en tik op een datum om die dag te openen.
</HowItWorksClip>

![Kalender met maanden in één oogopslag: elke dag is een rij van 24 gekleurde uren](/img/app/calendar-year.webp)

## Drie schalen: Maand, Week, Dag {#three-scales-month-week-day}

- **Maand**: een compacte lijst van weken onder maandnamen. Elke dag is een dunne rij van 24 uren, gekleurd naar de activiteit die je in elk uur logde. Het is de snelste manier om je ritme over maanden te zien.
- **Week**: dezelfde rijen, hoger, met weekkoppen en namen van weekdagen. De uren bovenaan zijn 00, 06, 12, 18, of uren met 12-uursnotatie als je **Instellingen → Algemeen → Tijdstijl** op **12 u** zet.
- **Dag**: één dag als lijst van uren, met bovenaan een strook met de data van de week.

![Kalender in de schaal Week: één rij per dag, één kolom per uur](/img/app/calendar-week.webp)

### Van schaal wisselen {#switching-scales}

- **Knijpen**: spreid twee vingers om in te zoomen (Maand → Week → Dag) en knijp om uit te zoomen. De weergave klikt vast op de dichtstbijzijnde schaal als je loslaat.
- **Menu**: gebruik het schaalmenu rechtsboven en kies **Maand**, **Week** of **Dag**.
- **Tik op een datum** (de weekdag en het nummer) in Week om die dag te openen.

### In de schaal Week {#in-the-week-scale}

- **Tik op een uur** om de details te zien.
- **Veeg naar rechts op een dag** en tik op het potlood om haar te wijzigen in Loggen.
- **Veeg naar links op een dag** om je [modules](/nl/docs/features/trackers) naast elke dag te zien. Veeg terug om ze te sluiten.

## Door de tijd gaan {#moving-through-time}

- Scroll omhoog om verder terug te gaan. Je geschiedenis gaat zo ver terug als je hebt gelogd. Vanaf versie 0.14.0 toont het gratis abonnement deze maand en de 6 maanden daarvoor; [Cadence Pro](../faq/cadence-pro.md) toont alles, en accounts die al bestonden, zijn uitgezonderd.
- Sleep in Dag vanaf de linker- of rechterrand van het scherm om naar de vorige of volgende dag te gaan.
- Tik op **Vandaag** om terug te springen naar het heden.

**Vandaag is altijd de nieuwste dag.** Cadence legt vast wat er gebeurde, niet wat gepland is, dus er zijn geen toekomstige dagen om naartoe te scrollen en niet vooruit te plannen.

## In de schaal Dag {#in-the-day-scale}

- **Tik op een uur** om de [details](./activity-tracking.md#details-of-an-hour) te openen: de activiteit, trackeritems, notities en widgets van je extensies.
- Op iPhone staan vanaf versie 0.14.0 je modulekaarten in een rij boven de uren (**Instellingen → Bijhouden → Modules → Dagscherm**).
- **Veeg naar links op een uur** om er een notitie voor te schrijven.

Zie [Je tijd loggen](/nl/docs/features/activity-tracking) en [Notities](/nl/docs/features/note-taking).

## Is er een maandweergave? {#is-there-a-month-view}

Ja: **Maand** is de meest uitgezoomde schaal van de Kalender. Voor een maand aan cijfers gebruik je het tabblad **Analyse** en kies je **Maand** als periode. Zie [Analyse](/nl/docs/features/analytics).

## Waar opent de app? {#where-does-the-app-open}

**Instellingen → Algemeen → Openen op** bepaalt of Cadence opent op de Kalender of op **Loggen**.
