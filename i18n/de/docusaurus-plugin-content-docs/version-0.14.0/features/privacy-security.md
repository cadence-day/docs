# Datenschutz und Sicherheit {#privacy--security}

[Verschlüsselungseinstellungen in Cadence öffnen](https://app.cadence.day/settings/encryption) ([so funktionieren diese Links](../intro.md#open-cadence))

Wie Cadence deine Daten speichert und schützt, in einfachen Worten. Die [Datenschutzerklärung](/de/docs/legal/privacy) ist die vollständige, verbindliche Fassung.

## Deine Daten liegen auf deinem iPhone {#your-data-lives-on-your-iphone}

Cadence ist lokal zuerst. Deine Aktivitäten, Stunden, Notizen und Tracker werden in einer Datenbank auf deinem iPhone gespeichert. Sie in dein Cadence-Konto zu kopieren ist optional: Das ist die **Cloud-Synchronisierung** (Einstellungen → Allgemein), und sie ist **standardmäßig aus**.

Auch bei ausgeschalteter Cloud-Synchronisierung nutzen dein Konto, deine Anmeldung und deine Verschlüsselungsschlüssel die Server von Cadence. Siehe [Cloud-Synchronisierung und Geräte](/de/docs/faq/sync-and-devices).

## Was verschlüsselt ist {#what-is-encrypted}

**Ende-zu-Ende-verschlüsselt** (auf deinem Gerät verschlüsselt, nur auf deinen Geräten lesbar):

- Aktivitätsnamen;
- Notiztext.

**Nicht Ende-zu-Ende-verschlüsselt**:

- die Zeiten der Stunden, die du einträgst, und zu welcher Aktivität jede gehört;
- Farben und Symbole von Aktivitäten;
- Einträge von Modulen und Momenten (zum Beispiel Stimmung oder ein Filmtitel mit Bewertung);
- deine Kontodaten (Name, E-Mail, Profilfoto).

Wenn die Cloud-Synchronisierung an ist, werden diese Daten über eine verschlüsselte Verbindung (TLS) gesendet und von unserem Datenbankanbieter gespeichert, der sie im Ruhezustand verschlüsselt. Nur die Ende-zu-Ende-verschlüsselten Felder sind für uns unlesbar.

### Wie die Verschlüsselung funktioniert {#how-the-encryption-works}

- Jedes Gerät hat seine eigenen Schlüssel, aufbewahrt im Schlüsselbund des iPhones.
- Text wird mit **AES-256-GCM** verschlüsselt. Der Schlüssel für jedes Textstück wird mit dem Schlüsselaustausch **X25519** für jedes deiner Geräte verpackt, sodass jedes gekoppelte Gerät ihn lesen kann.
- Deine Geräte veröffentlichen nur ihre **öffentlichen** Schlüssel bei Cadence. Private Schlüssel werden nie in einer für uns lesbaren Form an uns gesendet.
- Ältere Formate früherer Versionen der App werden weiterhin gelesen und, wenn möglich, aktualisiert.

Deine Schlüssel, den Fingerabdruck dieses Geräts und wie es funktioniert siehst du unter **Einstellungen → Datenschutz → Verschlüsselung**.

![Einstellungen, Verschlüsselung: der Bereich „Dieses Gerät“ mit Neues Gerät koppeln](/img/app/settings-encryption.webp)

### Ein neues Gerät koppeln {#linking-a-new-device}

Ein neues Gerät kann deine verschlüsselten Namen und Notizen erst lesen, wenn du es koppelst:

1. Melde dich auf dem neuen Gerät an. Cadence zeigt **Dieses Gerät koppeln** mit einem QR-Code.
2. Gehe auf einem Gerät, das deine Daten schon hat, zu **Einstellungen → Verschlüsselung → Neues Gerät koppeln** und scanne den Code.
3. Prüf, ob der Code auf beiden Geräten übereinstimmt, und tippe dann auf **Bestätigen & koppeln**.

![Neues Gerät koppeln: den Code einfügen oder den QR-Code scannen, der auf dem neuen Gerät angezeigt wird](/img/app/encryption-link-new-device.webp)

Wenn du das Koppeln überspringst (**Ohne Koppeln fortfahren**), werden verschlüsselte Namen und Notizen von deinen anderen Geräten auf dem neuen Gerät womöglich als „Entschlüsseln nicht möglich“ angezeigt, bis du es koppelst.

## Erweiterungen {#extensions}

Erweiterungen sind optional und brauchen ein Konto.

**Kalender, Standort und Apple Health** lesen Daten auf deinem iPhone. Was sie lesen, **bleibt auf deinem iPhone und wird nie hochgeladen**.

- **Kalender** zeigt die Kalendertermine deines iPhones neben deinen Stunden. Cadence speichert oder ändert sie nicht.
- **Standort** speichert, wo du warst, als du eine Stunde eingetragen hast.
- **Apple Health**: Cadence kann Herzfrequenz, Ruheherzfrequenz, Herzfrequenzvariabilität, Schritte, Geh- und Laufdistanz, Raddistanz, Treppenstufen, Trainingsminuten, Stehstunden, aktive Energie, Schlaf, Workouts und Achtsamkeitsminuten lesen. Welche davon, wählst du im iOS-Berechtigungsfenster. Es schreibt nie in Apple Health.

**Linear** verbindet dein Linear-Konto, nur lesend, und zeigt die dir zugewiesenen Issues, die du in einer Stunde begonnen oder abgeschlossen hast. Dein iPhone fragt Linear direkt; die Anmeldung läuft über einen Cadence-Server, der sie nicht speichert.

**Strava, GitHub und Spotify** werden genauso verbunden, nur lesend; was dein iPhone von ihnen bekommt, wird dir angezeigt und nicht gespeichert. Siehe [Erweiterungen](/de/docs/features/extensions) und die [Datenschutzerklärung](/de/docs/legal/privacy).

## Support-Zugriff {#support-access}

Ab Version 0.14.0 kann unser Support deine App nur ansehen, nachdem du es erlaubt hast, für begrenzte Zeit. Die Ansicht ist schreibgeschützt und geschwärzt: keine Aktivitätsnamen, Notizen oder Moduleinträge. Du kannst auch einen Bericht senden, den du vorher vollständig siehst. Siehe [Hilfe in der App](../faq/troubleshooting.md#getting-help-in-the-app).

Die [Datenschutzerklärung](/de/docs/legal/privacy) enthält die Einzelheiten. Siehe auch [Standort und Apple Health](/de/docs/features/extensions).

## Analyse und Diagnose {#analytics-and-diagnostics}

- **PostHog** erhält anonyme Nutzungsereignisse aus der iPhone-App (zum Beispiel App geöffnet, Bildschirm angesehen) mit Angaben zu Gerät und App-Version. Es erhält nie deine Inhalte, deinen Namen oder deine E-Mail.
- **Sentry** erhält einen Bericht, wenn die App abstürzt oder auf einen Fehler stößt, auch bei einem Fehler beim Ver- oder Entschlüsseln, ohne Schlüssel, verschlüsselte Daten oder deine Inhalte.
- **RevenueCat** (ab Version 0.14.0) erhält deine Kontokennung und Kaufinformationen, um festzustellen, ob Cadence Pro aktiv ist.
- **Expo** erhält Messwerte zur Leistung der App, etwa die Startzeit.

Wir verkaufen deine Daten nicht, zeigen keine Werbung und verfolgen dich nicht über andere Apps hinweg.

## Deine Einstellungen {#your-controls}

- **Cloud-Synchronisierung**: jederzeit an oder aus (Einstellungen → Allgemein).
- **Kalender, Standort und Apple Health**: Schalte sie aus (Einstellungen → Erweiterungen). Dort kannst du auch Standort- und Health-Verlauf löschen.
- **Linear**: Trenne es (Einstellungen → Erweiterungen → Linear). Tu das, bevor du die App löschst, denn das allein entfernt womöglich die Linear-Anmeldung nicht.
- **Export**: **Alle Daten exportieren** (Einstellungen → Allgemein) sichert deine Aktivitäten, Stunden, Notizen und Tracker von deinem iPhone als Datei (eine ZIP-Datei, wenn deine Notizen Bilder haben). **Alle Erweiterungsdaten exportieren** (Einstellungen → Erweiterungen) sichert deinen Standort- und Health-Verlauf in einer passphrasegeschützten Datei.
- **Dein Konto löschen**: Einstellungen → Konto → **Konto löschen**. Deine Anmeldung wird sofort entfernt, und die Daten in deinem Cadence-Konto werden 7 Tage später endgültig gelöscht. Das lässt sich nicht rückgängig machen. Daten auf deinem iPhone werden entfernt, wenn du die App löschst.

## Ein Sicherheitsproblem melden {#reporting-a-security-issue}

Eine Schwachstelle gefunden? Schreib bitte eine E-Mail an [admin@cadence.day](mailto:admin@cadence.day), statt sie öffentlich zu posten, mit einer Beschreibung und den Schritten zum Nachstellen.
