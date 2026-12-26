# Cadence ohne Konto nutzen {#using-cadence-without-an-account}

Auf dem iPhone kannst du Cadence nutzen, ohne dich zu registrieren. Tippe auf dem ersten Bildschirm auf **Ohne Konto weiter**. Alles, was du einträgst, bleibt auf deinem iPhone. Du kannst später in den Einstellungen ein Konto erstellen, wenn du deine Daten auf anderen Geräten haben möchtest.

Den Gastmodus gibt es nur auf dem iPhone. Die Web-App braucht weiterhin ein Konto.

## Was Gäste können {#what-a-guest-can-do}

- Stunden eintragen, Notizen hinzufügen und sie im **Kalender** sehen.
- Beim Einrichten eine Startauswahl an Aktivitäten wählen und danach eigene hinzufügen, umbenennen und entfernen.

Gäste haben die Tabs **Eintragen**, **Kalender** und **Einstellungen**, dazu einen Tab **Analyse**, der nur eine gesperrte Vorschau zeigt.

## Gratis-Grenzen {#free-limits}

Ab Version 0.14.0 gelten die [Grenzen des Gratis-Tarifs](../faq/cadence-pro.md) auch für Gäste: bis zu 9 aktive Aktivitäten, der aktuelle Monat und die 6 Monate davor als Verlauf, und keine Erweiterungen. Um Cadence Pro zu abonnieren, erstelle zuerst ein Konto.

## Was Gäste nicht haben {#what-a-guest-doesnt-have}

- **Keine Synchronisierung.** Nichts wird auf einen Server kopiert, und nichts erreicht die Web-App oder andere Geräte.
- **Kein Export.** Der Export in den Einstellungen ist für Konten.
- **Keine Erweiterungen.** Standort und Apple Health sind für Gäste aus.
- **Keine Module oder Momente.**
- **Keine Diagramme in der Analyse und kein Tab Profil.**
- **Keine Wiederherstellung.** Deine Daten gibt es nur auf diesem iPhone. Wenn du das Telefon verlierst oder ersetzt oder die App löschst, lassen sie sich nicht zurückholen. Cadence kann sie nicht für dich wiederherstellen, weil es nie eine Kopie hatte.

## Wo deine Daten sind {#where-your-data-is}

Deine Aktivitäten, Stunden, Notizen, Module und Momente liegen in einer Datenbank auf deinem iPhone. Aktivitätsnamen und Notiztext werden vor dem Speichern verschlüsselt, mit einem Schlüssel, der auf deinem iPhone bleibt. Wie andere App-Daten kann die Datenbank Teil der eigenen Backups deines iPhones sein (zum Beispiel des iCloud-Backups, falls du es nutzt). Ob der Schlüssel zurückkommt, wenn du ein Backup auf einem neuen iPhone wiederherstellst, haben wir nicht bestätigt, verlass dich also nicht darauf.

Ein Gast meldet sich nicht an, deshalb stellt Cadence keine Anmelde- oder Kontoanfrage. Eine Art von Anfrage stellt die App dennoch: Sie lädt die öffentliche Liste der Modul- und Momenttypen und die Aktivitätsvorlagen herunter. Diese Anfrage enthält kein Konto und keine deiner Daten. Sie erreicht aber unsere Server und legt ihnen, wie jede Anfrage, deine IP-Adresse offen.

## Deine Daten löschen {#delete-your-data}

**Einstellungen → Daten auf diesem iPhone löschen** entfernt deine Aktivitäten, Stunden, Notizen, Module und Momente von diesem iPhone. Du wirst um Bestätigung gebeten, und es lässt sich nicht rückgängig machen. Dein Verschlüsselungsschlüssel bleibt auf dem iPhone.

## Später ein Konto erstellen {#create-an-account-later}

**Einstellungen → Konto erstellen** öffnet zuerst eine kurze Erklärung. Wenn du weitermachst, registrierst du dich, dann verschlüsselt Cadence deine Daten für dein neues Konto erneut und kopiert sie in das Konto, damit du sie im Web und auf anderen Geräten öffnen kannst. Auf dem iPhone wird nichts gelöscht. Wenn der Upload unterbrochen wird, bleiben deine Daten auf dem iPhone, und die Einstellungen bieten **Synchronisierung fertig einrichten** an, damit du es erneut versuchen kannst.

Wenn du dich bei einem Konto anmeldest, das schon Daten hat:

- Cadence bittet dich zuerst, **dieses iPhone zu koppeln**, mit der Verschlüsselung des Kontos. Bis dahin wird nichts verschoben.
- Cadence überschreibt nie, was das Konto schon hat. Wo sich eine Stunde auf deinem iPhone mit einer Stunde im Konto überschneidet, bleiben beide Versionen als Synchronisierungskonflikt erhalten, und du entscheidest. Wenn sich Einträge auf eine Weise überschneiden, die es nicht auflösen kann, wird nichts verschoben, und Cadence sagt es dir.

Was Cadence erhebt und weitergibt, steht im Einzelnen unter [Datenschutz und Sicherheit](./privacy-security.md) und in der [Datenschutzerklärung](../legal/privacy.md).
