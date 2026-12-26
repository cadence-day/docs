# Prywatność i bezpieczeństwo {#privacy--security}

[Otwórz ustawienia szyfrowania w Cadence](https://app.cadence.day/settings/encryption) ([jak działają te linki](../intro.md#open-cadence))

Jak Cadence przechowuje i chroni twoje dane, prostymi słowami. [Polityka prywatności](/pl/docs/legal/privacy) to pełna, wiążąca wersja.

## Twoje dane są na twoim iPhonie {#your-data-lives-on-your-iphone}

Cadence działa najpierw lokalnie. Twoje aktywności, godziny, notatki i wpisy z modułów są zapisane w bazie danych na iPhonie. Kopiowanie ich na twoje konto Cadence jest opcjonalne: to **synchronizacja w chmurze** (Ustawienia → Ogólne) i jest **domyślnie wyłączona**.

Nawet przy wyłączonej synchronizacji w chmurze twoje konto, logowanie i klucze szyfrowania korzystają z serwerów Cadence. Zobacz [Synchronizacja w chmurze i urządzenia](/pl/docs/faq/sync-and-devices).

## Co jest szyfrowane {#what-is-encrypted}

**Szyfrowane end-to-end** (szyfrowane na twoim urządzeniu, czytelne tylko na twoich urządzeniach):

- nazwy aktywności;
- treść notatek.

**Niszyfrowane end-to-end**:

- czasy zapisywanych godzin i to, do jakiej aktywności każda należy;
- kolory i ikony aktywności;
- wpisy z modułów i momentów (na przykład nastrój albo tytuł filmu i ocena);
- dane twojego konta (imię i nazwisko, e-mail, zdjęcie profilowe).

Gdy synchronizacja w chmurze jest włączona, te dane są wysyłane szyfrowanym połączeniem (TLS) i przechowywane przez naszego dostawcę bazy danych, który szyfruje je w spoczynku. Tylko pola szyfrowane end-to-end są dla nas nieczytelne.

### Jak działa szyfrowanie {#how-the-encryption-works}

- Każde urządzenie ma własne klucze, przechowywane w Pęku kluczy iPhone’a.
- Tekst jest szyfrowany za pomocą **AES-256-GCM**. Klucz każdego fragmentu tekstu jest opakowywany dla każdego z twoich urządzeń za pomocą uzgadniania kluczy **X25519**, więc każde powiązane urządzenie może go odczytać.
- Twoje urządzenia publikują w Cadence tylko swoje klucze **publiczne**. Klucze prywatne nigdy nie są nam wysyłane w postaci, którą możemy odczytać.
- Starsze formaty z wcześniejszych wersji aplikacji są nadal odczytywane i, gdy to możliwe, aktualizowane.

Swoje klucze, odcisk tego urządzenia i sposób działania zobaczysz w **Ustawienia → Prywatność → Szyfrowanie**.

![Ustawienia, Szyfrowanie: sekcja „To urządzenie” z opcją Powiąż nowe urządzenie](/img/app/settings-encryption.webp)

### Powiązanie nowego urządzenia {#linking-a-new-device}

Nowe urządzenie nie odczyta twoich zaszyfrowanych nazw i notatek, dopóki go nie powiążesz:

1. Zaloguj się na nowym urządzeniu. Cadence pokaże **Powiąż to urządzenie** z kodem QR.
2. Na urządzeniu, które ma już twoje dane, przejdź do **Ustawienia → Szyfrowanie → Powiąż nowe urządzenie** i zeskanuj kod.
3. Sprawdź, czy kod widoczny na obu urządzeniach się zgadza, a potem dotknij **Potwierdź i powiąż**.

![Powiąż nowe urządzenie: wklej kod albo zeskanuj kod QR widoczny na nowym urządzeniu](/img/app/encryption-link-new-device.webp)

Jeśli pominiesz powiązanie (**Kontynuuj bez powiązania**), zaszyfrowane nazwy i notatki z twoich innych urządzeń mogą na nowym urządzeniu pokazywać „Nie można odszyfrować”, dopóki go nie powiążesz.

## Rozszerzenia {#extensions}

Rozszerzenia są opcjonalne i wymagają konta.

**Kalendarz, Lokalizacja i Apple Zdrowie** odczytują dane na twoim iPhonie. To, co odczytują, **zostaje na twoim iPhonie i nigdy nie jest wysyłane**.

- **Kalendarz** pokazuje wydarzenia z kalendarza twojego iPhone’a obok godzin. Cadence ich nie zapisuje ani nie zmienia.
- **Lokalizacja** zapisuje, gdzie jesteś, kiedy zapisujesz godzinę.
- **Apple Zdrowie**: Cadence może odczytywać tętno, tętno spoczynkowe, zmienność rytmu serca, kroki, dystans pieszo i w biegu, dystans na rowerze, pokonane piętra, minuty ćwiczeń, godziny stania, energię aktywną, sen, treningi i minuty uważności. W oknie uprawnień iOS wybierasz, które z nich. Nigdy nie zapisuje niczego w Apple Zdrowie.

**Linear** łączy twoje konto Linear, tylko do odczytu, i pokazuje zgłoszenia przypisane do ciebie, które w danej godzinie rozpoczęto lub ukończono. Twój iPhone pyta Linear bezpośrednio; logowanie przechodzi przez serwer Cadence, który go nie przechowuje.

**Strava, GitHub i Spotify** łączą się w ten sam sposób, tylko do odczytu; to, co twój iPhone od nich dostaje, jest ci pokazywane i nie jest przechowywane. Zobacz [Rozszerzenia](/pl/docs/features/extensions) i [Politykę prywatności](/pl/docs/legal/privacy).

## Dostęp dla wsparcia {#support-access}

Od wersji 0.14.0 nasze wsparcie może zajrzeć do twojej aplikacji tylko po tym, jak na to pozwolisz, na ograniczony czas. Widok jest tylko do odczytu i z ukrytymi danymi: bez nazw aktywności, notatek i wpisów z modułów. Możesz też wysłać zgłoszenie, które najpierw zobaczysz w całości. Zobacz [Pomoc w aplikacji](../faq/troubleshooting.md#getting-help-in-the-app).

[Polityka prywatności](/pl/docs/legal/privacy) zawiera szczegóły. Zobacz też [Lokalizacja i Apple Zdrowie](/pl/docs/features/extensions).

## Analityka i diagnostyka {#analytics-and-diagnostics}

- **PostHog** otrzymuje z aplikacji na iPhone’a anonimowe zdarzenia użycia (na przykład otwarcie aplikacji, wyświetlenie ekranu) wraz z informacjami o urządzeniu i wersji aplikacji. Nigdy nie otrzymuje twoich treści, imienia i nazwiska ani e-maila.
- **Sentry** otrzymuje raport, gdy aplikacja ulegnie awarii lub napotka błąd, w tym nieudane szyfrowanie lub odszyfrowanie, bez kluczy, zaszyfrowanych danych i twoich treści.
- **RevenueCat** (od wersji 0.14.0) otrzymuje identyfikator twojego konta i informacje o zakupie, aby stwierdzić, czy Cadence Pro jest aktywne.
- **Expo** otrzymuje pomiary wydajności aplikacji, takie jak czas uruchamiania.

Nie sprzedajemy twoich danych, nie pokazujemy reklam i nie śledzimy cię w innych aplikacjach.

## Twoje ustawienia {#your-controls}

- **Synchronizacja w chmurze**: włączona lub wyłączona, w każdej chwili (Ustawienia → Ogólne).
- **Kalendarz, Lokalizacja i Apple Zdrowie**: wyłącz je (Ustawienia → Rozszerzenia). Tam możesz też usunąć historię lokalizacji i zdrowia.
- **Linear**: rozłącz go (Ustawienia → Rozszerzenia → Linear). Zrób to, zanim usuniesz aplikację, bo samo usunięcie może nie wylogować z Linear.
- **Eksport**: **Eksportuj wszystkie dane** (Ustawienia → Ogólne) zapisuje twoje aktywności, godziny, notatki i miary z iPhone’a jako plik (ZIP, jeśli notatki mają zdjęcia). **Eksportuj wszystkie dane rozszerzeń** (Ustawienia → Rozszerzenia) zapisuje twoją historię lokalizacji i zdrowia w pliku chronionym frazą hasłową.
- **Usunięcie konta**: Ustawienia → Konto → **Usuń konto**. Twoje logowanie jest usuwane od razu, a dane na koncie Cadence są trwale usuwane 7 dni później. Tego nie można cofnąć. Dane na iPhonie są usuwane, gdy usuniesz aplikację.

## Zgłaszanie problemu z bezpieczeństwem {#reporting-a-security-issue}

Wykryła się luka w zabezpieczeniach? Napisz na [admin@cadence.day](mailto:admin@cadence.day), a nie publicznie, z opisem i krokami do odtworzenia.
