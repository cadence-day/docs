# Synchronizacja w chmurze i urządzenia {#cloud-sync--devices}

[Otwórz ustawienia ogólne w Cadence](https://app.cadence.day/settings/general) ([jak działają te linki](../intro.md#open-cadence))

Gdzie są twoje dane, co robi synchronizacja w chmurze i jak używać Cadence na więcej niż jednym urządzeniu.

## Gdzie są przechowywane moje dane? {#where-is-my-data-stored}

Na twoim iPhonie. Cadence trzyma twoje aktywności, godziny, notatki i wpisy z modułów w bazie danych na urządzeniu, więc aplikacja działa bez połączenia i nic nie musi być wysyłane.

Kopiowanie tych danych na twoje konto Cadence jest opcjonalne. Właśnie to robi **synchronizacja w chmurze**.

## Czym jest synchronizacja w chmurze? {#what-is-cloud-sync}

**Synchronizacja w chmurze** kopiuje twoje aktywności, notatki, wpisy z modułów i godziny na twoje konto Cadence i utrzymuje je aktualne. Znajdziesz ją w **Ustawienia → Ogólne → Synchronizacja w chmurze**.

![Ustawienia, Ogólne: sekcja Synchronizacja w chmurze z przełącznikiem „Synchronizuj z chmurą”](/img/app/settings-general-cloud-sync.webp)

Jest **domyślnie wyłączona**.

## Co się dzieje, gdy synchronizacja w chmurze jest wyłączona? {#what-happens-when-cloud-sync-is-off}

To „tryb lokalny”:

- Twoje aktywności, notatki, wpisy z modułów i godziny **zostają na iPhonie**. Nie są wysyłane.
- Twoje **konto, logowanie i klucze szyfrowania nadal korzystają z serwerów Cadence**. Nadal potrzebujesz konta i połączenia, by się zalogować.
- Niektóre wnioski liczone na serwerze wymagają włączonej synchronizacji w chmurze.
- Jeśli zgubisz iPhone’a, danych, które są tylko na nim, nie możemy przywrócić. Kopia zapasowa twojego iPhone’a (na przykład iCloud) nadal je zawiera.

## Co się dzieje, gdy włączę synchronizację w chmurze? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence prosi o potwierdzenie.
2. Wszystko, co zapisano przy wyłączonej synchronizacji, jest **wysyłane** na twoje konto.
3. Dotychczasowa historia twojego konta jest **kopiowana na twojego iPhone’a**.
4. Ekran **Synchronizowanie danych** pokazuje postęp, krok po kroku. Możesz dotknąć **Kontynuuj w tle** i dalej korzystać z aplikacji.

Potem nowe zmiany są wysyłane w tle. Nic nie jest usuwane, a zaszyfrowany tekst (nazwy aktywności i notatki) pozostaje zaszyfrowany dokładnie tak jak wcześniej.

Jeśli jesteś offline, synchronizacja czeka i sama wznawia się, gdy wrócisz do sieci. Jeśli coś się nie powiedzie, twoje dane są bezpieczne na iPhonie, a Ustawienia pokazują, ile elementów nadal czeka, wraz z przyciskiem **Synchronizuj ponownie**.

## Co się dzieje, gdy ponownie wyłączę synchronizację w chmurze? {#what-happens-when-i-turn-cloud-sync-off-again}

Synchronizacja się zatrzymuje. **Nic nie jest usuwane**: iPhone zachowuje wszystko, a to, co już wysłano, zostaje na twoim koncie. Nowe zmiany zostają na iPhonie, dopóki znów nie włączysz synchronizacji.

## Dlaczego synchronizacja w chmurze włączyła się sama? {#why-did-cloud-sync-turn-itself-on}

Ponieważ zalogowano się do **wersji webowej Cadence** na to samo konto. Wersja webowa pokazuje tylko to, co jest na twoim koncie Cadence, więc Cadence włącza synchronizację w chmurze i informuje o tym komunikatem „Synchronizacja w chmurze jest włączona”.

Możesz ją wyłączyć w **Ustawienia → Ogólne**. Wersja webowa przestanie wtedy pokazywać nowe dane z twojego iPhone’a.

## Czy mogę używać Cadence na kilku urządzeniach? {#can-i-use-cadence-on-several-devices}

Tak, przy włączonej synchronizacji w chmurze i tym samym koncie na każdym urządzeniu. Warto wiedzieć o dwóch rzeczach:

- **Najpierw powiąż każde nowe urządzenie.** Nazwy aktywności i notatki są szyfrowane kluczami, które są na twoich urządzeniach. Nowe urządzenie odczyta je dopiero po powiązaniu z urządzeniem, które już ma klucze, przez zeskanowanie kodu QR. Zobacz [Szyfrowanie i bezpieczeństwo](/pl/docs/faq/encryption).
- **Synchronizacja między wieloma urządzeniami jest wciąż dopracowywana.** Nie polegaj na niej jeszcze, by kilka urządzeń było idealnie zgranych. Jeśli edytujesz tę samą godzinę lub notatkę na dwóch urządzeniach, jedna ze zmian może nie pojawić się na drugim.

Historia lokalizacji i zdrowia nigdy się nie synchronizuje. Zostaje na iPhonie, który ją zapisał. Aby przenieść ją na nowego iPhone’a, użyj **Ustawienia → Rozszerzenia → Eksportuj dane** i **Importuj dane**.

## Czy Cadence działa offline? {#does-cadence-work-offline}

Tak. Wszystko, co zapisujesz, jest najpierw zapisywane na iPhonie. Przy włączonej synchronizacji w chmurze zmiany są wysyłane, gdy wrócisz do sieci.

## Jak usunąć swoje dane? {#how-do-i-delete-my-data}

- **Jeden wpis**: usuń go w aplikacji.
- **Historia lokalizacji lub zdrowia**: **Ustawienia → Rozszerzenia → Usuń historię lokalizacji** albo **Usuń historię zdrowia**.
- **Twoje konto**: **Ustawienia → Konto → Usuń konto**. To nie anuluje subskrypcji [Cadence Pro](./cadence-pro.md). Twoje logowanie jest usuwane od razu, a dane na koncie Cadence są trwale usuwane 7 dni później. Tego nie można cofnąć.
- **Dane na iPhonie**: usuń aplikację. Usunięcie konta nie kasuje kopii na urządzeniu.

Szczegóły są w [Polityce prywatności](/pl/docs/legal/privacy).
