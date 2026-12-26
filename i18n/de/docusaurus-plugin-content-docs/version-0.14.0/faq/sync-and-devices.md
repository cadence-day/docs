# Cloud-Synchronisierung und Geräte {#cloud-sync--devices}

[Allgemeine Einstellungen in Cadence öffnen](https://app.cadence.day/settings/general) ([so funktionieren diese Links](../intro.md#open-cadence))

Wo deine Daten liegen, was die Cloud-Synchronisierung tut und wie du Cadence auf mehr als einem Gerät nutzt.

## Wo werden meine Daten gespeichert? {#where-is-my-data-stored}

Auf deinem iPhone. Cadence hält deine Aktivitäten, Zeitblöcke, Notizen und Tracker in einer Datenbank auf dem Gerät, damit die App ohne Verbindung funktioniert und nichts hochgeladen werden muss.

Diese Daten in dein Cadence-Konto zu kopieren ist optional. Genau das tut die **Cloud-Synchronisierung**.

## Was ist die Cloud-Synchronisierung? {#what-is-cloud-sync}

Die **Cloud-Synchronisierung** kopiert deine Aktivitäten, Notizen, Tracker und Zeitblöcke in dein Cadence-Konto und hält sie aktuell. Du findest sie unter **Einstellungen → Allgemein → Cloud-Synchronisierung**.

![Einstellungen, Allgemein: der Bereich Cloud-Synchronisierung mit dem Schalter „Mit der Cloud synchronisieren“](/img/app/settings-general-cloud-sync.webp)

Sie ist **standardmäßig aus**.

## Was passiert, wenn die Cloud-Synchronisierung aus ist? {#what-happens-when-cloud-sync-is-off}

Das ist der „lokale Modus“:

- Deine Aktivitäten, Notizen, Tracker und Zeitblöcke **bleiben auf deinem iPhone**. Sie werden nicht hochgeladen.
- Dein **Konto, deine Anmeldung und deine Verschlüsselungsschlüssel nutzen weiterhin die Server von Cadence**. Du brauchst weiterhin ein Konto und eine Verbindung, um dich anzumelden.
- Einige Auswertungen, die auf dem Server berechnet werden, brauchen eine eingeschaltete Cloud-Synchronisierung.
- Wenn du dein iPhone verlierst, können wir Daten, die nur dort liegen, nicht wiederherstellen. Das eigene Backup deines iPhones (zum Beispiel das iCloud-Backup) enthält sie weiterhin.

## Was passiert, wenn ich die Cloud-Synchronisierung einschalte? {#what-happens-when-i-turn-cloud-sync-on}

1. Cadence bittet dich um Bestätigung.
2. Alles, was du bei ausgeschalteter Synchronisierung festgehalten hast, wird in dein Konto **hochgeladen**.
3. Der bestehende Verlauf deines Kontos wird **auf dein iPhone kopiert**.
4. Ein Bildschirm **Deine Daten werden synchronisiert** zeigt den Fortschritt, Schritt für Schritt. Du kannst auf **Im Hintergrund fortfahren** tippen und die App weiter nutzen.

Danach werden neue Änderungen im Hintergrund hochgeladen. Nichts wird gelöscht, und verschlüsselter Text (Aktivitätsnamen und Notizen) bleibt genau so verschlüsselt wie zuvor.

Wenn du offline bist, wartet die Synchronisierung und läuft von selbst weiter, sobald du wieder online bist. Wenn etwas fehlschlägt, bleiben deine Daten sicher auf deinem iPhone, und in den Einstellungen steht, wie viele Elemente noch warten, mit der Schaltfläche **Erneut synchronisieren**.

## Was passiert, wenn ich die Cloud-Synchronisierung wieder ausschalte? {#what-happens-when-i-turn-cloud-sync-off-again}

Die Synchronisierung endet. **Nichts wird gelöscht**: Dein iPhone behält alles, und was schon hochgeladen wurde, bleibt in deinem Konto. Neue Änderungen bleiben auf deinem iPhone, bis du die Synchronisierung wieder einschaltest.

## Warum hat sich die Cloud-Synchronisierung von selbst eingeschaltet? {#why-did-cloud-sync-turn-itself-on}

Weil du dich mit demselben Konto in der **Cadence-Web-App** angemeldet hast. Die Web-App zeigt nur, was in deinem Cadence-Konto liegt, deshalb schaltet Cadence die Cloud-Synchronisierung ein und sagt dir das mit der Meldung „Cloud-Synchronisierung ist jetzt an“.

Du kannst sie unter **Einstellungen → Allgemein** wieder ausschalten. Die Web-App zeigt dann keine neuen Daten von deinem iPhone mehr.

## Kann ich Cadence auf mehreren Geräten nutzen? {#can-i-use-cadence-on-several-devices}

Ja, mit eingeschalteter Cloud-Synchronisierung und demselben Konto auf jedem Gerät. Zwei Dinge solltest du wissen:

- **Kopple jedes neue Gerät zuerst.** Aktivitätsnamen und Notizen sind mit Schlüsseln verschlüsselt, die auf deinen Geräten liegen. Ein neues Gerät kann sie erst lesen, nachdem du es per QR-Code mit einem Gerät gekoppelt hast, das die Schlüssel schon hat. Siehe [Verschlüsselung und Sicherheit](/de/docs/faq/encryption).
- **Die Synchronisierung über mehrere Geräte wird noch fertiggestellt.** Verlass dich noch nicht darauf, dass mehrere Geräte vollkommen im Gleichklang bleiben. Wenn du dieselbe Stunde oder Notiz auf zwei Geräten bearbeitest, erscheint eine der Änderungen womöglich nicht auf dem anderen Gerät.

Standort- und Health-Verlauf werden nie synchronisiert. Sie bleiben auf dem iPhone, das sie aufgezeichnet hat. Um sie auf ein neues iPhone zu übertragen, nutze **Einstellungen → Erweiterungen → Daten exportieren** und **Daten importieren**.

## Funktioniert Cadence offline? {#does-cadence-work-offline}

Ja. Alles, was du einträgst, wird zuerst auf deinem iPhone gespeichert. Bei eingeschalteter Cloud-Synchronisierung werden Änderungen hochgeladen, sobald du wieder online bist.

## Wie lösche ich meine Daten? {#how-do-i-delete-my-data}

- **Ein Eintrag**: Lösche ihn in der App.
- **Standort- oder Health-Verlauf**: **Einstellungen → Erweiterungen → Standortverlauf löschen** oder **Health-Verlauf löschen**.
- **Dein Konto**: **Einstellungen → Konto → Konto löschen**. Dadurch wird ein [Cadence-Pro](./cadence-pro.md)-Abo nicht gekündigt. Deine Anmeldung wird sofort entfernt, und die Daten in deinem Cadence-Konto werden 7 Tage später endgültig gelöscht. Das lässt sich nicht rückgängig machen.
- **Daten auf deinem iPhone**: Lösche die App. Das Löschen des Kontos entfernt nicht die Kopie auf dem Gerät.

Einzelheiten stehen in der [Datenschutzerklärung](/de/docs/legal/privacy).
