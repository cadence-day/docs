---
sidebar_position: 5
---

# Verschlüsselung und Sicherheit {#encryption--security}

[Verschlüsselungseinstellungen in Cadence öffnen](https://app.cadence.day/settings/encryption) ([so funktionieren diese Links](../intro.md#open-cadence))

## Sind meine Daten verschlüsselt? {#is-my-data-encrypted}

Zum Teil, und zwar genau so:

- **Aktivitätsnamen** und **Notiztexte** sind **Ende-zu-Ende-verschlüsselt**: auf deinem Gerät verschlüsselt, nur auf deinen gekoppelten Geräten lesbar. Wir können sie nicht lesen.
- **Alles andere ist nicht Ende-zu-Ende-verschlüsselt**: die Zeiten der Stunden, die du einträgst, zu welcher Aktivität jede Stunde gehört, Farben und Symbole von Aktivitäten, Einträge von Modulen und Momenten (zum Beispiel Stimmung oder ein Filmtitel mit Bewertung) und deine Kontodaten.

Der gesamte Datenverkehr zu Cadence nutzt TLS, und unser Datenbankanbieter verschlüsselt gespeicherte Daten im Ruhezustand.

## Welche Verschlüsselung nutzt Cadence? {#which-encryption-does-cadence-use}

AES-256-GCM für den Text, wobei der Schlüssel jedes Textstücks mit X25519 für jedes deiner Geräte verpackt wird. Ältere Formate früherer Versionen werden weiterhin gelesen und aktualisiert. Mehr in [Datenschutz und Sicherheit](/de/docs/features/privacy-security#how-the-encryption-works).

## Wo sind meine Schlüssel? {#where-are-my-keys}

Im Schlüsselbund deines iPhones. Jedes Gerät hat seinen eigenen. Deine Geräte veröffentlichen nur ihre öffentlichen Schlüssel bei Cadence. Du siehst sie unter **Einstellungen → Datenschutz → Verschlüsselung**.

## Wie nutze ich meine Daten auf einem neuen Gerät? {#how-do-i-use-my-data-on-a-new-device}

Kopple es:

1. Melde dich auf dem neuen Gerät an. Es zeigt **Dieses Gerät koppeln** und einen QR-Code.
2. Auf einem Gerät, das deine Daten hat: **Einstellungen → Verschlüsselung → Neues Gerät koppeln**, und scanne den Code.
3. Prüf, ob beide Geräte denselben Code zeigen, und tippe dann auf **Bestätigen & koppeln**.

## Warum sehe ich „Entschlüsseln nicht möglich“? {#why-do-i-see-unable-to-decrypt}

Das Gerät, auf dem du bist, hat den Schlüssel nicht, mit dem der Text verschlüsselt wurde, meist weil es noch nicht mit deinem anderen Gerät gekoppelt ist. Kopple es (siehe oben). Cadence überschreibt den verschlüsselten Text in diesem Zustand nie, deshalb wird er durch das Koppeln wieder lesbar.

## Was passiert, wenn ich alle meine Geräte verliere? {#what-happens-if-i-lose-all-my-devices}

Deine Verschlüsselungsschlüssel liegen nur auf deinen Geräten. Wenn jedes Gerät, das sie hat, weg ist, können wir deine Aktivitätsnamen und Notiztexte nicht wiederherstellen. Alles, was nicht Ende-zu-Ende-verschlüsselt ist, liegt weiterhin in deinem Konto, sofern die Cloud-Synchronisierung an war.

## Können Cadence-Mitarbeitende meine Daten sehen? {#can-cadence-employees-see-my-data}

Nicht deine Aktivitätsnamen oder Notiztexte. Daten, die nicht Ende-zu-Ende-verschlüsselt sind und die du mit deinem Konto synchronisiert hast, sind durch Zugriffskontrollen geschützt, aber auf unseren Servern technisch lesbar. (Was der Support in der App sehen kann, ist weiter oben beschrieben.) Daten, die du nie synchronisiert hast, liegen gar nicht auf unseren Servern.

## Sind Standort- oder Health-Daten verschlüsselt? {#is-location-or-health-data-encrypted}

Sie verlassen dein iPhone nie, werden also in keiner Form hochgeladen. Auf dem Gerät schützt sie iOS. Siehe [Standort und Health](/de/docs/faq/location-health).

## Kann der Support in meine App schauen? {#can-support-look-at-my-app}

Ab Version 0.14.0 nur, wenn du es erlaubst, für begrenzte Zeit. Die Ansicht ist schreibgeschützt und zeigt nie Aktivitätsnamen, Notizen oder das, was du in Modulen eingetragen hast. Siehe [Hilfe in der App](./troubleshooting.md#getting-help-in-the-app).

## Werden meine Daten an Dritte weitergegeben? {#is-my-data-shared-with-third-parties}

Wir verkaufen deine Daten nicht und geben sie nicht für Werbung weiter. Wir nutzen einige Dienstleister, um Cadence zu betreiben (Anmeldung, Datenbank, Analyse, Diagnose und ab Version 0.14.0 der Abo-Status), aufgeführt in der [Datenschutzerklärung](/de/docs/legal/privacy#service-providers).

## Wie melde ich ein Sicherheitsproblem? {#how-do-i-report-a-security-issue}

Schreib eine E-Mail an [admin@cadence.day](mailto:admin@cadence.day) mit einer Beschreibung und den Schritten zum Nachstellen. Bitte veröffentliche es nicht öffentlich.
