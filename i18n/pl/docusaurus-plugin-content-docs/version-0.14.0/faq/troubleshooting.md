# Rozwiązywanie problemów {#troubleshooting}

## Moich danych nie ma na drugim urządzeniu {#my-data-isnt-on-my-other-device}

Sprawdź trzy rzeczy:

1. **Synchronizacja w chmurze** jest włączona na obu urządzeniach (Ustawienia → Ogólne). Gdy jest wyłączona, dane zostają na iPhonie, na którym je zapisano.
2. Oba urządzenia są zalogowane na **to samo konto**.
3. Nowe urządzenie jest **powiązane**, więc może odczytać nazwy aktywności i notatki (Ustawienia → Szyfrowanie → Powiąż nowe urządzenie).

Synchronizacja między wieloma urządzeniami jest wciąż dopracowywana, więc zmiana wprowadzona na dwóch urządzeniach naraz może nie pojawić się na obu. Zobacz [Synchronizacja w chmurze i urządzenia](/pl/docs/faq/sync-and-devices).

## Synchronizacja nie mogła się zakończyć {#sync-could-not-finish}

Ustawienia → Ogólne pokazują, ile elementów nadal czeka. Sprawdź połączenie i dotknij **Synchronizuj ponownie**. W międzyczasie twoje dane są bezpieczne na iPhonie.

## Widzę „Nie można odszyfrować” {#i-see-unable-to-decrypt}

To urządzenie nie ma klucza, którym zaszyfrowano tekst. Powiąż je z urządzeniem, które ma twoje dane. Zobacz [Szyfrowanie i bezpieczeństwo](/pl/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## Nie mogę się zalogować {#i-cant-sign-in}

- Użyj tej samej metody, której użyto przy rejestracji (Apple, Google lub e-mail).
- Przy e-mailu poproś o kod i wpisz kod, który ci wyślemy.
- Sprawdź połączenie: logowanie zawsze go wymaga.

## Mapa albo odczyty ze Zdrowia są puste {#the-map-or-health-readings-are-empty}

- Sprawdź, czy **Lokalizacja** lub **Zdrowie** jest włączone w Ustawienia → Rozszerzenia.
- Lokalizacja jest zapisywana tylko dla godzin zapisanych, gdy jest włączona i dozwolona.
- W przypadku Zdrowia sprawdź **Zdrowie → Udostępnianie → Aplikacje → Cadence**.

Zobacz [Lokalizacja i Zdrowie](/pl/docs/faq/location-health).

## Godziny wyglądają nie tak {#times-look-wrong}

Sprawdź **Ustawienia → Ogólne → Styl godziny** i **Początek tygodnia**.

## Nie mogę usunąć konta {#i-cant-delete-my-account}

Usuń je w **Ustawienia → Konto → Usuń konto**, mając połączenie z internetem. Jeśli się nie uda, napisz na [admin@cadence.day](mailto:admin@cadence.day).

## Eksport nie zawiera wszystkiego {#export-doesnt-contain-everything}

**Eksportuj wszystkie dane** (Ustawienia → Ogólne) eksportuje to, co jest na tym iPhonie. Przy włączonej synchronizacji w chmurze może brakować historii, która jeszcze się pobiera; plik wskazuje, które tabele są niekompletne. Historia lokalizacji i zdrowia jest eksportowana osobno w **Ustawienia → Rozszerzenia → Eksportuj wszystkie dane rozszerzeń**.

## Pomoc w aplikacji {#getting-help-in-the-app}

Od wersji 0.14.0 zalogowane osoby mają **Ustawienia → Pomoc** z dwiema opcjami. Obie zależą od ciebie.

**Wyślij zgłoszenie.** Dotknij **Przygotuj zgłoszenie**. Całe zgłoszenie zobaczysz, zanim dotkniesz **Wyślij do wsparcia**: dane aplikacji i systemu, stan synchronizacji w chmurze, informację, czy nazwa każdej aktywności była widoczna (nigdy samą nazwę) i ostatnie komunikaty o błędach. Przeczytaj komunikaty o błędach przed wysłaniem. Dostajesz kod zgłoszenia, który podajesz wsparciu. Zgłoszenie jest usuwane po 30 dniach.

**Dostęp dla wsparcia.** Jeśli poprosisz o pomoc, wsparcie może poprosić o wgląd w twoją aplikację. Prośba pojawia się w aplikacji i nic nie jest pokazywane, dopóki nie dotkniesz **Zezwól na 1 godzinę**. Możesz wydłużyć to do 4 lub 24 godzin albo dotknąć **Zatrzymaj teraz**, w **Ustawienia → Pomoc → Dostęp dla wsparcia**. Widok jest tylko do odczytu i z ukrytymi danymi: wsparcie widzi kolory i ikony twoich aktywności, czasy zapisane w ostatnich 14 dniach oraz dane techniczne, takie jak stan synchronizacji. Nie widzi nazw aktywności, notatek ani tego, co wpisano w modułach, i niczego nie może zmienić. Pełną listę znajdziesz w [Polityce prywatności](/pl/docs/legal/privacy).

## Niektóre starsze dni lub funkcje są zablokowane {#some-older-days-or-features-are-locked}

Zobacz [Cadence Pro](./cadence-pro.md), gdzie opisano limity planu darmowego (od wersji 0.14.0). Jeśli masz subskrypcję, a nadal je widzisz, dotknij **Ustawienia → Subskrypcja → Przywróć zakupy**.

## Jak zgłosić błąd? {#how-do-i-report-a-bug}

Napisz na [admin@cadence.day](mailto:admin@cadence.day), podając, co się stało, czego oczekiwano, model iPhone’a i wersję aplikacji (Ustawienia → O aplikacji i prawne), albo napisz na [Discordzie Cadence](https://discord.gg/cW9gCRA6Kn).
