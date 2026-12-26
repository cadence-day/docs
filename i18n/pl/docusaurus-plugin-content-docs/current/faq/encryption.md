---
sidebar_position: 5
---

# Szyfrowanie i bezpieczeństwo {#encryption--security}

[Otwórz ustawienia szyfrowania w Cadence](https://app.cadence.day/settings/encryption) ([jak działają te linki](../intro.md#open-cadence))

## Czy moje dane są szyfrowane? {#is-my-data-encrypted}

Częściowo, i to dokładnie:

- **Nazwy aktywności** i **treść notatek** są **szyfrowane end-to-end**: szyfrowane na twoim urządzeniu, czytelne tylko na twoich powiązanych urządzeniach. My ich nie odczytamy.
- **Wszystko inne nie jest szyfrowane end-to-end**: czasy zapisywanych godzin, to, do jakiej aktywności należy każda godzina, kolory i ikony aktywności, wpisy z modułów i momentów (takie jak nastrój albo tytuł filmu i ocena) oraz dane twojego konta.

Cały ruch do Cadence korzysta z TLS, a nasz dostawca bazy danych szyfruje przechowywane dane.

## Jakiego szyfrowania używa Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM dla tekstu, przy czym klucz każdego fragmentu tekstu jest opakowywany osobno dla każdego z twoich urządzeń za pomocą X25519. Starsze formaty z wcześniejszych wersji są nadal odczytywane i aktualizowane. Więcej w [Prywatność i bezpieczeństwo](/pl/docs/features/privacy-security#how-the-encryption-works).

## Gdzie są moje klucze? {#where-are-my-keys}

W Pęku kluczy twojego iPhone’a. Każde urządzenie ma własny. Twoje urządzenia publikują w Cadence tylko swoje klucze publiczne. Zobaczysz je w **Ustawienia → Prywatność → Szyfrowanie**.

## Jak korzystać z moich danych na nowym urządzeniu? {#how-do-i-use-my-data-on-a-new-device}

Powiąż je:

1. Zaloguj się na nowym urządzeniu. Pokaże **Powiąż to urządzenie** i kod QR.
2. Na urządzeniu, które ma twoje dane: **Ustawienia → Szyfrowanie → Powiąż nowe urządzenie** i zeskanuj kod.
3. Sprawdź, czy oba urządzenia pokazują ten sam kod, a potem dotknij **Potwierdź i powiąż**.

## Dlaczego widzę „Nie można odszyfrować”? {#why-do-i-see-unable-to-decrypt}

Urządzenie, na którym jesteś, nie ma klucza, którym zaszyfrowano ten tekst, zwykle dlatego, że nie zostało jeszcze powiązane z twoim drugim urządzeniem. Powiąż je (patrz wyżej). Cadence nigdy nie nadpisuje zaszyfrowanego tekstu w takim stanie, więc po powiązaniu znów będzie czytelny.

## Co się stanie, jeśli stracę wszystkie urządzenia? {#what-happens-if-i-lose-all-my-devices}

Twoje klucze szyfrowania są tylko na twoich urządzeniach. Jeśli znikną wszystkie urządzenia, które je mają, nie odzyskamy nazw twoich aktywności ani treści notatek. Wszystko, co nie jest szyfrowane end-to-end, nadal jest na twoim koncie, jeśli synchronizacja w chmurze była włączona.

## Czy pracownicy Cadence mogą zobaczyć moje dane? {#can-cadence-employees-see-my-data}

Nie widzą nazw twoich aktywności ani treści notatek. Dane, które nie są szyfrowane end-to-end i które zsynchronizowano z kontem, są chronione kontrolą dostępu, ale technicznie są czytelne na naszych serwerach. (To, co wsparcie może zobaczyć w aplikacji, opisano wyżej.) Danych, których nigdy nie zsynchronizowano, na naszych serwerach w ogóle nie ma.

## Czy dane o lokalizacji i zdrowiu są szyfrowane? {#is-location-or-health-data-encrypted}

Nigdy nie opuszczają twojego iPhone’a, więc nie są wysyłane w żadnej postaci. Na urządzeniu chroni je iOS. Zobacz [Lokalizacja i Zdrowie](/pl/docs/faq/location-health).

## Czy wsparcie może zajrzeć do mojej aplikacji? {#can-support-look-at-my-app}

Od wersji 0.14.0 tylko jeśli na to pozwolisz, na ograniczony czas. Widok jest tylko do odczytu i nigdy nie pokazuje nazw aktywności, notatek ani tego, co wpisano w modułach. Zobacz [Pomoc w aplikacji](./troubleshooting.md#getting-help-in-the-app).

## Czy moje dane są udostępniane osobom trzecim? {#is-my-data-shared-with-third-parties}

Nie sprzedajemy ani nie udostępniamy twoich danych w celach reklamowych. Korzystamy z kilku dostawców usług, by Cadence działało (logowanie, baza danych, analityka, diagnostyka, a od wersji 0.14.0 także stan subskrypcji); są wymienieni w [Polityce prywatności](/pl/docs/legal/privacy#service-providers).

## Jak zgłosić problem z bezpieczeństwem? {#how-do-i-report-a-security-issue}

Napisz na [admin@cadence.day](mailto:admin@cadence.day), opisując problem i kroki do jego odtworzenia. Prosimy, nie publikuj tego publicznie.
