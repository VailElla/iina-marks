<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <strong>Deutsch</strong> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <a href="./README.pt-BR.md">Português</a>
</p>

# IINA Marks

Markieren Sie einen Moment mit **B**, oder drücken Sie **I** und **O**, um einen Bereich zu speichern, während Sie ein lokales Video in [IINA](https://iina.io/) ansehen. Fügen Sie später Anmerkungen hinzu und übergaben Sie einfach das JSON- oder CSV-Format dieses Videos an einen Editor oder einen Skript.

[Laden Sie das Plugin herunter](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## Installieren

In IINA Settings → Plugins installiere von GitHub unter Verwendung von `VailElla/iina-marks`. Alternativ öffne das heruntergeladene `.iinaplgz` mit IINA. Aktiviere **IINA Marks** und öffne dein Video erneut. Getestet mit IINA 1.5.2 auf Apple Silicon. Zusätzliche Tools sind nicht erforderlich.

| Schlüssel | Aktion |
| --- | --- |
| B | Sofort einen Punkt speichern |
| I | Ein Bereich starten |
| O | Den Bereich an einer späteren Position beenden |
| J / K | Zur vorherigen oder nächsten Markierung springen, am Listenende von vorn beginnen und umgekehrt |
| Control + M | Die Seitenleiste „Markierungen“ öffnen |

Drücke die Tasten mit Buchstaben ohne Shift. Alle Aktionen sind im Plugin-Menü verfügbar. Um Konflikte mit einem anderen Plugin zu vermeiden, ändere die mpv-Tastenbezeichnungen in den Plugin-Einstellungen oder gib `none` ein und starte anschließend IINA neu.

## Überprüfung und Export

Klicke auf eine Zeit in der Seitenleiste, um direkt dorthin zu springen. **Hinweis** ersetzt den Hinweis in der jeweiligen Zeile. Verwende **×**, um eine Markierung nach Bestätigung zu entfernen. Punkte können innerhalb eines Bereichs hinzugefügt werden. Beende oder abbreche einen geöffneten Bereich vor dem Exportieren.

Klicke auf **JSON** oder **CSV** am unteren Rand der Seitenleiste. Für `Interview.mp4` erstellt das Plugin `Interview.json` oder `Interview.csv` neben der Quelle. Bestehende Dateinamen erhalten eine numerische Endung. Der Ordner muss schreibbar sein. Jede Exportdatei enthält den Dateinamen und ausschließlich die Markierungen des Videos in chronologischer Reihenfolge. Verwende JSON, um den Notentext genau zu bewahren. CSV fügt vor textartigem Text, der wie eine Formel aussieht, ein Apostroph hinzu, damit Tabellenkalkulationsleser ihn verstehen können.

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## Speicherung und Privatsphäre

Markierungen und unvollendete Bereiche werden automatisch im lokalen Datenverzeichnis des Plugins gespeichert, wobei sie nach absoluten Dateipfaden gekennzeichnet sind. Das Verschieben oder Umbenennen eines Videos unterbricht die Zuordnung. Exportieren Sie zuerst. Das Ersetzen eines Videos auf demselben Pfad verwendet seine Markierungen erneut. Exporte überspringen den übergeordneten Pfad. Es handelt sich um Handoff-Dateien und können in dieser Version nicht importiert werden.

Das Plugin nutzt IINA's Bildschirmanzeige und Dateizugriff für lokale Speicherung und Export. Es stellt keine Netzwerkanfragen, führt keine externen Befehle aus und schreibt niemals in das Video. Notizen und Dateinamen können private Informationen enthalten. Überprüfen Sie sie, bevor Sie sie teilen.

## Entwicklung

Führen Sie `node --test test.js` mit Node.js 22 oder neuer aus. Führen Sie `./package.sh` auf macOS aus, um das Release-Archiv zu bauen. Das Plugin selbst verwendet einfaches JavaScript und HTML. Für eine Wiedergabekontrolle verwenden Sie ein temporäres Video, markieren Sie zwei Punkte und einen Bereich im Vollbildmodus, fügen Sie eine Notiz hinzu, öffnen Sie erneut, zoomen Sie und vergleichen Sie beide Ausgaben.

Die J/K-Navigationskonvention wurde von [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro) inspiriert. Dieses Plugin wurde unabhängig mit OpenAI Codex entwickelt. Lizenziert unter der [MIT-Lizenz](LICENSE).
