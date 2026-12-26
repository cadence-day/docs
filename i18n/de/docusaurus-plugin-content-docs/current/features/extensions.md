import HowItWorksClip from '@site/docs/features/_HowItWorksClip';

# Erweiterungen {#extensions}

[Erweiterungen in Cadence öffnen](https://app.cadence.day/settings/extensions) ([so funktionieren diese Links](../intro.md#open-cadence))

<HowItWorksClip scene="extensions" label="So funktioniert es: Erweiterungen in den Einstellungen öffnen, Kalender einschalten und seine Termine bei einer Stunde sehen">
  Schalte in den Einstellungen eine Erweiterung ein, dann tippe auf eine Stunde, um zu sehen, was sie hinzufügt.
</HowItWorksClip>

Erweiterungen geben den Stunden, die du einträgst, Kontext: deinen Kalender, wo du warst, was dein Körper getan hat oder was du in einem anderen Dienst gemacht hast. Sie laufen auf deinem iPhone, jede ist optional, und keine tut etwas, bevor du sie einschaltest oder verbindest. **Erweiterungen brauchen ein Konto**: Ohne eines gibt es keine. Ab Version 0.14.0 gehören sie zu [Cadence Pro](../faq/cadence-pro.md); Konten, die schon vorher existierten, behalten sie kostenlos. Im Gratis-Tarif steht auf jeder Karte **Pro**.

## Die Galerie {#the-gallery}

Öffne **Einstellungen → Erweiterungen**. Jede Erweiterung hat eine eigene Karte mit ihrem Zustand, und du kannst die Liste durchsuchen.

| Erweiterung | Was sie einer Stunde hinzufügt |
| --- | --- |
| [Kalender](#calendar) | Deine Kalendertermine |
| [Apple Health](#apple-health) | Deine Werte aus Apple Health |
| [Standort](#location) | Wo du warst, auf einer Karte |
| [Strava](#strava) | Deine Aktivitäten |
| [Linear](#linear) | Deine Issues |
| [GitHub](#github) | Deine Commits und Pull Requests |
| [Spotify](#spotify) | Die Musik, die du gehört hast |

Eine Karte kann Folgendes zeigen:

- **An** oder **Aus**: eine Erweiterung, die dein iPhone nutzt. Du schaltest sie mit einem Schalter ein.
- **Verbinden**: eine Erweiterung, die dein Konto bei einem anderen Dienst braucht.
- **Braucht Erlaubnis**: Der iOS-Zugriff fehlt.

Das Siegel kennzeichnet eine Erweiterung als **Von Cadence zertifiziert**. Vor Version 0.14.0 kennzeichnet ein Etikett **Vorschau** eine Erweiterung, die zu Cadence Pro gehört und noch kostenlos ist; das ist Linear.

## Eine Seite pro Erweiterung {#one-page-per-extension}

Tippe auf eine Karte, um ihre Seite zu öffnen. Sie hat den Schalter oder die Schaltfläche **Verbinden**, **Was sie liest**, **Datenschutz**, **Was sie erfasst** und, wo die Erweiterung Daten hält, die du exportieren oder löschen kannst, **Daten**. Erweiterungen mit einer Detailansicht bieten außerdem **Vorschau**, die diese Ansicht mit Beispieldaten öffnet, damit du hineinschauen kannst, bevor du etwas einschaltest.

Was eine Erweiterung hinzufügt, erscheint, wenn du auf eine Stunde tippst. Mit **Widgets bearbeiten** wählst du dort, was angezeigt wird und in welcher Reihenfolge ([Details einer Stunde](./activity-tracking.md#details-of-an-hour)).

## Kalender {#calendar}

Schalte ihn ein, und iOS fragt nach dem Zugriff auf deine Kalender. Cadence zeigt dann die Termine der Stunde, die du öffnest, und eine Tagesübersicht dieses Tages.

- **Liest:** Titel, Zeit und Kalenderfarbe jedes Termins. Er fügt keine Termine hinzu und ändert keine.
- **Gespeichert:** nirgends. Termine werden live von deinem iPhone gelesen und nur im Arbeitsspeicher gehalten.

## Apple Health {#apple-health}

Schalte es ein, und iOS fragt, was Cadence lesen darf. Eine Stunde zeigt dann deine Werte, und ein Tipp auf einen öffnet die letzten 7 Tage.

- **Liest:** Herzfrequenz, Ruheherzfrequenz, Herzfrequenzvariabilität, Schritte, Geh- und Laufdistanz, Raddistanz, Treppenstufen, Trainingsminuten, Stehstunden, aktive Energie, Schlaf, Workouts und Achtsamkeitsminuten. Es **schreibt nie** in Apple Health.
- **Gespeichert:** als Stundensummen nur auf deinem iPhone, aus iCloud- und Geräte-Backups herausgehalten, bis du sie löschst. Cadence übernimmt auch deinen bestehenden Verlauf, bis zu deiner frühesten Messung.
- **Wählen, was angezeigt wird:** Die Schalter unter **Messwerte** blenden einen Wert aus. Sie hindern Cadence nicht daran, ihn zu lesen; dafür änderst du den Zugriff in der App Apple Health.

## Standort {#location}

Schalte ihn ein, und iOS fragt nach dem Zugriff **Beim Verwenden der App**. Cadence fragt nie nach **Immer** und zeichnet im Hintergrund nichts auf. Wenn du eine Stunde einträgst, liest es deine Position einmal und speichert sie als Ort dieser Stunde. Tippe bei einer Stunde auf die Karte für die Route dieses Tages und eine Vollbildkarte.

- **Liest:** deine ungefähre Position, in dem Moment, in dem du eine Stunde einträgst.
- **Gespeichert:** nur auf deinem iPhone, aus iCloud- und Geräte-Backups herausgehalten, bis du ihn löschst.
- **Karte bei einem Zeitblock zeigen** blendet die Karte bei einer Stunde aus oder ein.

Stunden, die du eingetragen hast, während der Standort aus war, haben keinen Ort.

## Erweiterungen, die sich mit einem Dienst verbinden {#extensions-that-connect-to-a-service}

Strava, Linear, GitHub und Spotify brauchen dein Konto dort. Öffne die Erweiterung und tippe auf **Verbinden**.

- Deine Anmeldung wird im Schlüsselbund deines iPhones aufbewahrt, nie auf den Servern von Cadence. Bei Linear und GitHub läuft die Anmeldung über einen Cadence-Server, der nichts speichert. Bei Strava und Spotify meldest du dich direkt von deinem iPhone aus an.
- Wenn du eine Stunde öffnest, fragt dein iPhone den Dienst direkt. Was zurückkommt, wird dir angezeigt und **nicht gespeichert**.
- Sie lesen nur: Sie können nichts in deinem Konto dort ändern.

### Strava {#strava}

Du verbindest dich mit deiner eigenen Strava-App, die ein Strava-Abo braucht. Die Seite der Erweiterung listet die Schritte auf; deine Client-ID und dein Client Secret bleiben auf deinem iPhone und gehen nur an Strava.

**Liest:** Name, Sportart, Startzeit, Bewegungszeit und Distanz deiner Aktivitäten. Eine Stunde zeigt die Aktivitäten, die du in ihr begonnen hast, und die Detailansicht die sieben Tage bis dahin.

### Linear {#linear}

**Liest:** dir zugewiesene Issues, die du begonnen oder abgeschlossen hast: Kennung, Titel, Link und die Zeiten, zu denen sie begonnen und abgeschlossen wurden.

### GitHub {#github}

Wähl nach der Anmeldung, welche Repositories Cadence sehen darf. Eine Organisation muss es womöglich zuerst freigeben.

**Liest:** deine Commits (ID, Titel, Zeiten) und Pull Requests, die du geöffnet, gemergt oder geprüft hast (Nummer, Titel, Link, Zeiten), mit ihrem Repository und ihrer Organisation. Es fragt nie nach Code, obwohl die GitHub-Berechtigung **Contents** das Lesen erlauben würde. **Private Namen ausblenden** blendet die Namen privater Arbeit aus.

### Spotify {#spotify}

Du verbindest dich mit der Client-ID deiner eigenen Spotify-App, die Spotify Premium braucht. Die Seite der Erweiterung listet die Schritte auf.

**Liest:** die Titel, die du zuletzt gehört hast: Titel, Künstler, Link, Länge und Zeit. Spotify gibt nur deine letzten Titel weiter, daher zeigen ältere Stunden womöglich keine oder nur einige.

## Ausschalten, löschen und übertragen {#turning-off-deleting-and-moving}

- **Kalender, Apple Health oder Standort auszuschalten** stoppt sie und behält den Verlauf.
- **Standortverlauf löschen** und **Health-Verlauf löschen** auf den Seiten dieser Erweiterungen löschen ihn. Solange Apple Health an ist, liest Cadence deinen Health-Verlauf beim nächsten Öffnen erneut ein; schalte es zuerst aus, wenn du ihn weg haben möchtest.
- **Trennen** meldet einen Dienst auf diesem iPhone ab. **Trennen und Daten löschen** entfernt außerdem die Angaben deiner eigenen Strava- oder Spotify-App.
- Wenn du dich von Cadence abmeldest, werden diese Anmeldungen und App-Angaben von deinem iPhone entfernt.
- **Alle Erweiterungsdaten exportieren** sichert deinen **Standort- und Health-Verlauf** in einer Datei, die mit einer Passphrase deiner Wahl geschützt ist, und **Erweiterungsdaten importieren** bringt sie auf einem anderen iPhone zurück. Anmeldungen sind nicht in der Datei. Cadence kann die Passphrase nicht wiederherstellen, wenn du sie vergisst.

Siehe auch: [FAQ zu Standort und Health](/de/docs/faq/location-health) und die [Datenschutzerklärung](/de/docs/legal/privacy).
