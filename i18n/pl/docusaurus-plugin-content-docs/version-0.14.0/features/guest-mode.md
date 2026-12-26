# Korzystanie z Cadence bez konta {#using-cadence-without-an-account}

Na iPhonie możesz zacząć korzystać z Cadence bez rejestracji. Na pierwszym ekranie dotknij **Wypróbuj Cadence bez konta**. Wszystko, co zapiszesz, zostaje na twoim iPhonie. Konto możesz założyć później, w Ustawieniach, jeśli zechcesz mieć dane na innych urządzeniach.

Tryb gościa jest tylko na iPhonie. Wersja webowa nadal wymaga konta.

## Co może gość {#what-a-guest-can-do}

- Zapisywać godziny, dodawać notatki i oglądać je w **Kalendarzu**.
- Wybrać zestaw aktywności na start podczas konfiguracji, a potem dodawać, zmieniać nazwy i usuwać własne.

Gość ma karty **Zapis**, **Kalendarz** i **Ustawienia** oraz kartę **Analizy**, która pokazuje tylko zablokowany podgląd.

## Darmowe limity {#free-limits}

Od wersji 0.14.0 do gości stosuje się [limity planu darmowego](../faq/cadence-pro.md): do 9 aktywnych aktywności, bieżący miesiąc i 6 miesięcy przed nim w historii oraz brak rozszerzeń. Aby wykupić Cadence Pro, najpierw załóż konto.

## Czego gość nie ma {#what-a-guest-doesnt-have}

- **Brak synchronizacji.** Nic nie jest kopiowane na serwer i nic nie trafia do wersji webowej ani na inne urządzenia.
- **Brak eksportu.** Eksport w Ustawieniach jest dla kont.
- **Brak rozszerzeń.** Lokalizacja i Apple Zdrowie są dla gości wyłączone.
- **Brak modułów i momentów.**
- **Brak wykresów w Analizach i brak karty Profil.**
- **Brak odzyskiwania.** Twoje dane istnieją tylko na tym iPhonie. Jeśli zgubisz lub wymienisz telefon albo usuniesz aplikację, nie da się ich przywrócić. Cadence nie może ich odzyskać, bo nigdy nie miało kopii.

## Gdzie są twoje dane {#where-your-data-is}

Twoje aktywności, godziny, notatki, moduły i momenty są w bazie danych na iPhonie. Nazwy aktywności i treść notatek są szyfrowane, zanim zostaną zapisane, kluczem, który zostaje na twoim iPhonie. Tak jak inne dane aplikacji, baza może wchodzić w skład kopii zapasowych samego iPhone’a (na przykład kopii iCloud, jeśli z niej korzystasz). Czy klucz wraca po przywróceniu kopii na nowym iPhonie, tego nie potwierdziliśmy, więc nie polegaj na tym.

Gość się nie loguje, więc Cadence nie wysyła żadnego żądania logowania ani konta. Aplikacja wysyła jeden rodzaj żądania: pobiera publiczną listę typów modułów i momentów oraz gotowe zestawy aktywności. To żądanie nie zawiera konta ani żadnych twoich danych. Dociera jednak do naszych serwerów, więc, jak każde żądanie, ujawnia im twój adres IP.

## Usuń swoje dane {#delete-your-data}

**Ustawienia → Usuń dane na tym iPhonie** usuwa z tego iPhone’a twoje aktywności, godziny, notatki, moduły i momenty. Cadence prosi o potwierdzenie, a tego nie można cofnąć. Twój klucz szyfrowania zostaje na iPhonie.

## Załóż konto później {#create-an-account-later}

**Ustawienia → Utwórz konto** najpierw otwiera krótkie wyjaśnienie. Jeśli przejdziesz dalej, rejestrujesz się, a potem Cadence szyfruje twoje dane ponownie dla nowego konta i kopiuje je na konto, dzięki czemu możesz je otworzyć w sieci i na innych urządzeniach. Nic na iPhonie nie jest usuwane. Jeśli wysyłanie zostanie przerwane, dane zostają na iPhonie, a Ustawienia oferują **Dokończ konfigurację synchronizacji**, by spróbować ponownie.

Jeśli logujesz się na konto, które ma już dane:

- Cadence najpierw prosi, aby **powiązać ten iPhone** z szyfrowaniem konta. Dopóki tego nie zrobisz, nic nie jest przenoszone.
- Cadence nigdy nie nadpisuje tego, co konto już ma. Gdy godzina na iPhonie nakłada się na godzinę na koncie, obie wersje zostają zachowane jako konflikt synchronizacji i ty wybierasz. Jeśli wpisy nakładają się w sposób, którego nie da się rozwiązać, nic nie jest przenoszone, a Cadence o tym informuje.

Szczegóły tego, co Cadence zbiera i udostępnia, znajdziesz w [Prywatność i bezpieczeństwo](./privacy-security.md) oraz w [Polityce prywatności](../legal/privacy.md).
