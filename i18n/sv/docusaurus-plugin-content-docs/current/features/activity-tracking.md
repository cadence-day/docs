# Logga din tid {#logging-your-time}

[Öppna Logg i Cadence](https://app.cadence.day/my_day) ([så fungerar de här länkarna](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Cadence räknar i timmar. För varje timme av din dag väljer du den aktivitet som beskriver den bäst. Med tiden blir de färgade timmarna en bild av hur du faktiskt lever.

## Fliken Logg {#the-log-tab}

I **Logg** registrerar du din dag.

<HowItWorksClip scene="log" label="Så fungerar det: logga timmar och lägg till en anteckning i Logg">
  Rulla till en timme och tryck på det du gjorde. Timmen fylls i och hjulet går vidare till nästa. Tryck på <strong>+</strong> vid en timme för att lägga till en anteckning.
</HowItWorksClip>

- Högst upp finns datumet. Tryck på det, eller på kalenderknappen, för att välja en annan dag (upp till i dag).
- I mitten finns ett hjul med dagens timmar.
- Under det frågar Cadence om timmen i mitten, till exempel **”Vad gjorde du kl. 15?”**, och listar dina aktiviteter. Tiden skrivs med 12 eller 24 timmar, enligt **Inställningar → Allmänt → Tidsvisning**.

Så här loggar du en timme:

1. Rulla hjulet så att timmen du vill ha hamnar i mitten.
2. Tryck på en aktivitet i listan.

Det är allt. Cadence går vidare till nästa timme.

För att lägga till en anteckning trycker du på **+** vid en timme, eller sveper uppåt på hjulet för timmen i mitten. Du kan också öppna menyn **...** högst upp och välja **Ny anteckning**. Se [Anteckningar](/sv/docs/features/note-taking).

Om du använder [moduler](/sv/docs/features/trackers) kommer deras kort efter kolumnen för kl. 23: fortsätt rulla för att registrera dagens värden. Från version 0.14.0, om du inte har någon modul på, föreslår Cadence några, med Höjdpunkter, Humör och Energi först.

När varje timme av dagen är ifylld, och alla modulkort som visas i Logg är besvarade, ser du **Gör klart min dag** och din nuvarande svit, och du kan dela din dag.

Cadence planerar inte framåt: du kan inte logga en dag efter i dag.

## Aktiviteter {#activities}

Aktiviteter är de kategorier du loggar dina timmar i, till exempel Arbete, Sömn, Träning eller Vänner. Du väljer dina första under introduktionen, och du kan ändra dem när som helst.

Gå till **Inställningar → Spårning → Aktiviteter**:

![Inställningar, Aktiviteter: listan över aktiva aktiviteter med handtag för att dra](/img/app/settings-activities.webp)

- **Lägg till** en aktivitet: ge den ett namn, en **Färg** och en **Ikon**.
- **Redigera** en: tryck på den för att se dess timmar och veckomönster, och ändra namn, färg eller ikon.
- **Ändra ordning**: dra för att ordna om. Ordningen är ordningen i listan i Logg.
- **Håll ned för att inaktivera** (**Inaktivera aktivitet** före version 0.14.0): döljer den vid loggning men behåller dess historik. Inaktiverade aktiviteter listas under **Inaktiverade aktiviteter**. Tryck på en för att aktivera den igen.
- **Radera aktivitet**: om den har loggade timmar frågar Cadence vilken aktivitet de ska flyttas till. Raderade aktiviteter kan återställas från **Raderade aktiviteter**.

Du kommer också till redigeringen från aktivitetslistan i Logg.

Från version 0.14.0:

- en aktivitets skärm har flikarna **Analys** och **Inställningar** som du kan svepa mellan;
- det finns fler färger, och du kan färga om dina aktiviteter med ett **Färgtema**;
- gratisplanen rymmer upp till 9 aktiva aktiviteter ([Cadence Pro](../faq/cadence-pro.md) rymmer 40; konton som redan fanns är undantagna).

Aktivitetsnamn krypteras på din enhet. Se [Kryptering och säkerhet](/sv/docs/faq/encryption).

## Detaljer för en timme {#details-of-an-hour}

Tryck på en timme i Kalenderns skala Vecka eller Dag för att se allt om den:

- aktiviteten;
- **Mätare**: poster för den timmen, till exempel humör (svep på en rad för att radera den);
- dina **anteckningar**, med **Skriv en anteckning** för att lägga till en;
- widgetar från de [tillägg](/sv/docs/features/extensions) du har slagit på, till exempel **Apple Hälsa**-avläsningar och en **karta** över var du var.

Från version 0.14.0 visar bladet datum och tid, Apple Hälsa-värden är små rutor med en linje som visar timmarna runt omkring, och **Redigera widgetar** ändrar bladet på plats:

- ta bort en widget, eller håll ned en och dra den dit du vill ha den;
- tryck på **Lägg till widget** för att öppna ett galleri med ett exempel på varje widget, grupperat efter källa, och lägg till en med ett tryck;
- tryck på **Återställ till standard** för att gå tillbaka till startuppsättningen. Dina data finns kvar.

Ditt upplägg gäller för varje timme. Widgetar från tillägg kräver [Cadence Pro](../faq/cadence-pro.md), utom på konton som redan fanns.

## Vart du går härnäst {#where-to-go-next}

- [Kalender](/sv/docs/features/timeline-calendar): se dina månader, veckor och dagar.
- [Anteckningar](/sv/docs/features/note-taking): ge en timme sitt sammanhang.
- [Moduler och ögonblick](/sv/docs/features/trackers): följ mer än aktiviteter.
- [Analys](/sv/docs/features/analytics): diagram över din tid.
