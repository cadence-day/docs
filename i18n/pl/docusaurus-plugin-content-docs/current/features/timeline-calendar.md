# Kalendarz {#calendar}

[Otwórz Kalendarz w Cadence](https://app.cadence.day/calendar) ([jak działają te linki](../intro.md#open-cadence))

import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

Karta Kalendarz pokazuje wszystko, co zapisano, od miesięcy w jednym spojrzeniu po pojedynczy dzień. Jej nazwa na pasku kart zależy od skali, na którą patrzysz: **Miesiąc**, **Tydzień** lub **Dzień**.

<HowItWorksClip scene="week" label="Jak to działa: widok Tydzień w Kalendarzu">
  Każdy wiersz to dzień, a każda kolumna to godzina. Dotknij godziny, aby zobaczyć jej szczegóły, ściągnij lub rozsuń palce, aby przełączać między Tygodniem a Miesiącem, i dotknij daty, aby otworzyć ten dzień.
</HowItWorksClip>

![Kalendarz z miesiącami w jednym spojrzeniu: każdy dzień to rząd 24 kolorowych godzin](/img/app/calendar-year.webp)

## Trzy skale: Miesiąc, Tydzień, Dzień {#three-scales-month-week-day}

- **Miesiąc**: zwarta lista tygodni pod nazwami miesięcy. Każdy dzień to cienki rząd 24 godzin, pokolorowanych według aktywności zapisanej w danej godzinie. To najszybszy sposób, by zobaczyć swój rytm na przestrzeni miesięcy.
- **Tydzień**: te same rzędy, wyższe, z nagłówkami tygodni i nazwami dni tygodnia. Godziny u góry pokazują 00, 06, 12, 18 albo etykiety 12-godzinne, jeśli w **Ustawienia → Ogólne → Styl godziny** ustawisz **12 h**.
- **Dzień**: jeden dzień jako lista godzin, z paskiem dat tygodnia u góry.

![Kalendarz w skali Tydzień: jeden rząd na dzień, jedna kolumna na godzinę](/img/app/calendar-week.webp)

### Przełączanie skal {#switching-scales}

- **Ściągnięcie palców**: rozsuń dwa palce, aby przybliżyć (Miesiąc → Tydzień → Dzień), i ściągnij je, aby oddalić. Po puszczeniu widok przeskakuje do najbliższej skali.
- **Menu**: użyj menu skali w prawym górnym rogu i wybierz **Miesiąc**, **Tydzień** lub **Dzień**.
- **Dotknij daty** (dnia tygodnia i numeru) w Tygodniu, aby otworzyć ten dzień.

### W skali Tydzień {#in-the-week-scale}

- **Dotknij godziny**, aby zobaczyć jej szczegóły.
- **Przesuń dzień w prawo** i dotknij ołówka, aby edytować go w Zapisie.
- **Przesuń dzień w lewo**, aby zobaczyć swoje [moduły](/pl/docs/features/trackers) obok każdego dnia. Przesuń z powrotem, aby je zamknąć.

## Poruszanie się w czasie {#moving-through-time}

- Przewiń w górę, aby sięgnąć dalej wstecz. Twoja historia sięga tak daleko, jak zapisywano. Od wersji 0.14.0 plan darmowy pokazuje ten miesiąc i 6 miesięcy przed nim; [Cadence Pro](../faq/cadence-pro.md) pokazuje wszystko, a konta, które już istniały, są z tego wyłączone.
- W Dniu przeciągnij od lewej lub prawej krawędzi ekranu, aby przejść do poprzedniego lub następnego dnia.
- Dotknij **Dzisiaj**, aby wrócić do teraźniejszości.

**Dzisiaj jest zawsze najnowszym dniem.** Cadence zapisuje to, co się wydarzyło, a nie to, co zaplanowano, więc nie ma przyszłych dni do przewijania ani planowania z wyprzedzeniem.

## W skali Dzień {#in-the-day-scale}

- **Dotknij godziny**, aby otworzyć jej [szczegóły](./activity-tracking.md#details-of-an-hour): aktywność, wpisy z modułów, notatki i widżety z twoich rozszerzeń.
- Na iPhonie, od wersji 0.14.0, karty modułów są w rzędzie nad godzinami (**Ustawienia → Śledzenie → Moduły → Ekran dnia**).
- **Przesuń godzinę w lewo**, aby napisać do niej notatkę.

Zobacz [Zapisywanie czasu](/pl/docs/features/activity-tracking) i [Notatki](/pl/docs/features/note-taking).

## Czy jest widok miesiąca? {#is-there-a-month-view}

Tak: **Miesiąc** to najbardziej oddalona skala Kalendarza. Aby zobaczyć liczby z miesiąca, użyj karty **Analizy** i wybierz **Miesiąc** jako okres. Zobacz [Analizy](/pl/docs/features/analytics).

## Gdzie otwiera się aplikacja? {#where-does-the-app-open}

**Ustawienia → Ogólne → Otwieraj na** decyduje, czy Cadence otwiera się na Kalendarzu, czy na **Zapisie**.
