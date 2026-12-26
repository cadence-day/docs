# Fehlerbehebung {#troubleshooting}

## Meine Daten sind nicht auf meinem anderen Gerät {#my-data-isnt-on-my-other-device}

Prüf drei Dinge:

1. Die **Cloud-Synchronisierung** ist auf beiden Geräten an (Einstellungen → Allgemein). Wenn sie aus ist, bleiben Daten auf dem iPhone, auf dem sie aufgezeichnet wurden.
2. Beide Geräte sind mit demselben **Konto** angemeldet.
3. Das neue Gerät ist **gekoppelt**, damit es Aktivitätsnamen und Notizen lesen kann (Einstellungen → Verschlüsselung → Neues Gerät koppeln).

Die Synchronisierung über mehrere Geräte wird noch fertiggestellt, deshalb erscheint eine Änderung, die du auf zwei Geräten gleichzeitig machst, womöglich nicht auf beiden. Siehe [Cloud-Synchronisierung und Geräte](/de/docs/faq/sync-and-devices).

## Die Synchronisierung konnte nicht abgeschlossen werden {#sync-could-not-finish}

Unter Einstellungen → Allgemein steht, wie viele Elemente noch warten. Prüf deine Verbindung und tippe auf **Erneut synchronisieren**. Deine Daten sind in der Zwischenzeit sicher auf deinem iPhone.

## Ich sehe „Entschlüsseln nicht möglich“ {#i-see-unable-to-decrypt}

Dieses Gerät hat den Schlüssel nicht, mit dem der Text verschlüsselt wurde. Kopple es mit einem Gerät, das deine Daten hat. Siehe [Verschlüsselung und Sicherheit](/de/docs/faq/encryption#why-do-i-see-unable-to-decrypt).

## Ich kann mich nicht anmelden {#i-cant-sign-in}

- Nutze dieselbe Methode wie bei der Registrierung (Apple, Google oder E-Mail).
- Fordere bei E-Mail einen Code an und gib den Code ein, den wir dir per E-Mail schicken.
- Prüf deine Verbindung: Für die Anmeldung brauchst du immer eine.

## Die Karte oder die Health-Werte sind leer {#the-map-or-health-readings-are-empty}

- Prüf, ob **Standort** oder **Health** unter Einstellungen → Erweiterungen an ist.
- Der Standort wird nur für Stunden gespeichert, die du einträgst, während er an und erlaubt ist.
- Prüf bei Health **Health → Teilen → Apps → Cadence**.

Siehe [Standort und Health](/de/docs/faq/location-health).

## Die Uhrzeiten sehen falsch aus {#times-look-wrong}

Prüf **Einstellungen → Allgemein → Zeitstil** und **Woche beginnt am**.

## Ich kann mein Konto nicht löschen {#i-cant-delete-my-account}

Lösche es unter **Einstellungen → Konto → Konto löschen**, mit einer Verbindung. Wenn es nicht klappt, schreib an [admin@cadence.day](mailto:admin@cadence.day).

## Der Export enthält nicht alles {#export-doesnt-contain-everything}

**Alle Daten exportieren** (Einstellungen → Allgemein) exportiert, was auf diesem iPhone liegt. Bei eingeschalteter Cloud-Synchronisierung kann Verlauf fehlen, der noch geladen wird; die Datei nennt, welche Tabellen unvollständig sind. Standort- und Health-Verlauf werden getrennt exportiert, unter **Einstellungen → Erweiterungen → Alle Erweiterungsdaten exportieren**.

## Hilfe in der App {#getting-help-in-the-app}

Ab Version 0.14.0 haben angemeldete Nutzende **Einstellungen → Hilfe** mit zwei Optionen. Beide sind deine Entscheidung.

**Einen Bericht senden.** Tippe auf **Bericht vorbereiten**. Du siehst den ganzen Bericht, bevor du auf **An den Support senden** tippst: Angaben zu App und System, den Stand der Cloud-Synchronisierung, ob jeder Aktivitätsname sichtbar war (nie den Namen selbst) und aktuelle Fehlermeldungen. Lies die Fehlermeldungen, bevor du sendest. Du bekommst einen Berichtscode, den du dem Support nennst. Der Bericht wird nach 30 Tagen gelöscht.

**Support-Zugriff.** Wenn du um Hilfe bittest, kann der Support darum bitten, deine App zu sehen. Die Anfrage erscheint in der App, und nichts wird angezeigt, solange du nicht auf **1 Stunde erlauben** tippst. Unter **Einstellungen → Hilfe → Support-Zugriff** kannst du auf 4 oder 24 Stunden verlängern oder auf **Jetzt beenden** tippen. Die Ansicht ist schreibgeschützt und geschwärzt: Der Support sieht die Farben und Symbole deiner Aktivitäten, die Zeiten, die du in den letzten 14 Tagen eingetragen hast, und technische Angaben wie den Stand der Synchronisierung. Aktivitätsnamen, Notizen oder das, was du in Modulen eingetragen hast, sieht er nicht, und er kann nichts ändern. Die [Datenschutzerklärung](/de/docs/legal/privacy) enthält die vollständige Liste.

## Einige ältere Tage oder Funktionen sind gesperrt {#some-older-days-or-features-are-locked}

Siehe [Cadence Pro](./cadence-pro.md) für die Grenzen des Gratis-Tarifs (ab Version 0.14.0). Wenn du abonniert hast und sie trotzdem siehst, tippe auf **Einstellungen → Abo → Käufe wiederherstellen**.

## Wie melde ich einen Fehler? {#how-do-i-report-a-bug}

Schreib an [admin@cadence.day](mailto:admin@cadence.day) und nenne, was passiert ist, was du erwartet hast, dein iPhone-Modell und die App-Version (Einstellungen → Infos & Rechtliches), oder schreib im [Cadence-Discord](https://discord.gg/cW9gCRA6Kn).
