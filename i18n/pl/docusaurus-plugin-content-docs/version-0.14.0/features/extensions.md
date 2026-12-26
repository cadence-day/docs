import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Rozszerzenia {#extensions}

[Otwórz Rozszerzenia w Cadence](https://app.cadence.day/settings/extensions) ([jak działają te linki](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="Jak to działa: otwieranie Rozszerzeń w Ustawieniach, włączanie Kalendarza i oglądanie jego wydarzeń przy godzinie">
  Włącz rozszerzenie w Ustawieniach, a potem dotknij godziny, aby zobaczyć, co dodaje.
</HowItWorksClip>

Rozszerzenia dodają kontekst do zapisywanych godzin: twój kalendarz, miejsce, w którym jesteś, to, co robiło twoje ciało, albo to, co zrobiono w innej usłudze. Działają na twoim iPhonie, każde jest opcjonalne i żadne nic nie robi, dopóki go nie włączysz lub nie połączysz. **Rozszerzenia wymagają konta**: bez niego ich nie ma. Od wersji 0.14.0 są częścią [Cadence Pro](../faq/cadence-pro.md); konta, które już istniały, zachowują je za darmo. W planie darmowym każda karta ma napis **Pro**.

## Galeria {#the-gallery}

Otwórz **Ustawienia → Rozszerzenia**. Każde rozszerzenie ma własną kartę ze swoim stanem, a listę możesz przeszukiwać.

| Rozszerzenie | Co dodaje do godziny |
| --- | --- |
| [Kalendarz](#calendar) | Twoje wydarzenia z kalendarza |
| [Apple Zdrowie](#apple-health) | Twoje odczyty z Apple Zdrowie |
| [Lokalizacja](#location) | Miejsce, w którym jesteś, na mapie |
| [Strava](#strava) | Twoje aktywności |
| [Linear](#linear) | Twoje zgłoszenia |
| [GitHub](#github) | Twoje commity i pull requesty |
| [Spotify](#spotify) | Muzyka, której słuchasz |

Karta może pokazywać:

- **Włączone** lub **Wyłączone**: rozszerzenie, które korzysta z twojego iPhone’a. Włączasz je przełącznikiem.
- **Połącz**: rozszerzenie, które potrzebuje twojego konta w innej usłudze.
- **Wymaga zgody**: brakuje dostępu iOS.

Pieczęć oznacza rozszerzenie **Certyfikowane przez Cadence**. Przed wersją 0.14.0 napis **Podgląd** oznacza rozszerzenie, które należy do Cadence Pro i jest jeszcze darmowe; to Linear.

## Jedna strona na rozszerzenie {#one-page-per-extension}

Dotknij karty, aby otworzyć jej stronę. Jest na niej przełącznik albo przycisk **Połącz**, **Co odczytuje**, **Prywatność**, **Co zbiera** oraz, jeśli rozszerzenie przechowuje dane, które można wyeksportować lub usunąć, **Dane**. Rozszerzenia z widokiem szczegółowym oferują też **Podgląd**, który otwiera ten widok z przykładowymi danymi, by dało się zajrzeć, zanim cokolwiek włączysz.

To, co dodaje rozszerzenie, pojawia się po dotknięciu godziny. Użyj tam **Edytuj widżety**, aby wybrać, co się pokazuje i w jakiej kolejności ([szczegóły godziny](./activity-tracking.md#details-of-an-hour)).

## Kalendarz {#calendar}

Włącz go, a iOS poprosi o dostęp do twoich kalendarzy. Cadence pokaże wtedy wydarzenia z otwartej godziny oraz plan tego dnia.

- **Odczytuje:** tytuł, czas i kolor kalendarza każdego wydarzenia. Nie dodaje ani nie zmienia wydarzeń.
- **Przechowuje:** nigdzie. Wydarzenia są odczytywane na żywo z twojego iPhone’a i trzymane tylko w pamięci.

## Apple Zdrowie {#apple-health}

Włącz je, a iOS zapyta, co Cadence może odczytywać. Godzina pokaże wtedy twoje odczyty, a dotknięcie jednego otwiera ostatnie 7 dni.

- **Odczytuje:** tętno, tętno spoczynkowe, zmienność rytmu serca, kroki, przebyty dystans pieszo i w biegu, dystans na rowerze, pokonane piętra, minuty ćwiczeń, godziny stania, energię aktywną, sen, treningi i minuty uważności. **Nigdy niczego nie zapisuje** w Apple Zdrowie.
- **Przechowuje:** jako sumy godzinowe tylko na twoim iPhonie, poza iCloud i kopiami zapasowymi urządzenia, dopóki ich nie usuniesz. Cadence kopiuje też twoją dotychczasową historię, aż do najwcześniejszego odczytu.
- **Wybierz, co się pokazuje:** przełączniki **Miary** ukrywają odczyt. Nie powstrzymują Cadence przed jego odczytywaniem; aby to zrobić, zmień dostęp w aplikacji Zdrowie.

## Lokalizacja {#location}

Włącz ją, a iOS poprosi o dostęp **Podczas używania aplikacji**. Cadence nigdy nie prosi o **Zawsze** i nie nagrywa w tle. Kiedy zapisujesz godzinę, raz odczytuje twoją pozycję i zapisuje ją jako miejsce tej godziny. Dotknij mapy przy godzinie, aby zobaczyć trasę tego dnia i mapę na całym ekranie.

- **Odczytuje:** twoją przybliżoną pozycję w chwili zapisywania godziny.
- **Przechowuje:** tylko na twoim iPhonie, poza iCloud i kopiami zapasowymi urządzenia, dopóki jej nie usuniesz.
- **Pokaż mapę przy fragmencie** ukrywa lub pokazuje mapę przy godzinie.

Godziny zapisane przy wyłączonej Lokalizacji nie mają miejsca.

## Rozszerzenia łączące się z usługą {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub i Spotify potrzebują twojego konta w danej usłudze. Otwórz rozszerzenie i dotknij **Połącz**.

- Twoje logowanie jest przechowywane w Pęku kluczy iPhone’a, nigdy na serwerach Cadence. W przypadku Linear i GitHub logowanie przechodzi przez serwer Cadence, który niczego nie zapisuje. Strava i Spotify logują się bezpośrednio z twojego iPhone’a.
- Kiedy otwierasz godzinę, twój iPhone pyta usługę bezpośrednio. To, co wraca, jest ci pokazywane i **nie jest przechowywane**.
- Tylko odczytują: nie mogą niczego zmienić na twoim koncie w tej usłudze.

### Strava {#strava}

Łączysz się własną aplikacją Strava, która wymaga subskrypcji Strava. Kroki wypisano na stronie rozszerzenia; twój Client ID i Client Secret zostają na iPhonie i trafiają tylko do Strava.

**Odczytuje:** nazwę, dyscyplinę, czas rozpoczęcia, czas ruchu i dystans twoich aktywności. Godzina pokazuje aktywności, które się w niej zaczęły, a widok szczegółowy siedem dni do niej.

### Linear {#linear}

**Odczytuje:** zgłoszenia przypisane do ciebie, które rozpoczęto lub ukończono: identyfikator, tytuł, link oraz czasy rozpoczęcia i ukończenia.

### GitHub {#github}

Po zalogowaniu wybierz, które repozytoria Cadence może widzieć. Organizacja może najpierw musieć to zatwierdzić.

**Odczytuje:** twoje commity (identyfikator, tytuł, czasy) i pull requesty, które otwarto, scalono lub zrecenzowano (numer, tytuł, link, czasy), wraz z repozytorium i organizacją. Nigdy nie prosi o kod, choć uprawnienie **Contents** w GitHub pozwalałoby go odczytać. **Ukryj prywatne nazwy** ukrywa nazwy prywatnej pracy.

### Spotify {#spotify}

Łączysz się przez Client ID własnej aplikacji Spotify, która wymaga Spotify Premium. Kroki wypisano na stronie rozszerzenia.

**Odczytuje:** ostatnio odtwarzane utwory: tytuł, wykonawcę, link, długość i czas. Spotify udostępnia tylko ostatnie utwory, więc starsze godziny mogą nie mieć ich wcale albo tylko część.

## Wyłączanie, usuwanie i przenoszenie {#turning-off-deleting-and-moving}

- **Wyłączenie Kalendarza, Apple Zdrowie lub Lokalizacji** zatrzymuje je i zachowuje całą historię.
- **Usuń historię lokalizacji** i **Usuń historię zdrowia** na stronach tych rozszerzeń ją usuwają. Gdy Apple Zdrowie jest włączone, Cadence odczytuje twoją historię ze Zdrowia ponownie przy następnym otwarciu; jeśli chcesz, by zniknęła, najpierw je wyłącz.
- **Rozłącz** wylogowuje z usługi na tym iPhonie. **Rozłącz i usuń dane** usuwa także dane twojej własnej aplikacji Strava lub Spotify.
- Wylogowanie z Cadence usuwa te logowania i dane aplikacji z twojego iPhone’a.
- **Eksportuj wszystkie dane rozszerzeń** zapisuje twoją **historię lokalizacji i zdrowia** w pliku chronionym wybraną przez ciebie frazą hasłową, a **Importuj dane rozszerzeń** przywraca ją na innym iPhonie. Logowań w pliku nie ma. Cadence nie odzyska frazy hasłowej, jeśli ją zapomnisz.

Zobacz też: [FAQ o Lokalizacji i Zdrowiu](/pl/docs/faq/location-health) oraz [Politykę prywatności](/pl/docs/legal/privacy).
