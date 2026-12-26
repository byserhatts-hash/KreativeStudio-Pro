# KreativeStudio – Professional Universal Creative Design & Document Suite

KreativeStudio ist eine lokale, browserbasierte Kreativanwendung. Das Projekt wurde aus dem bereitgestellten AgentenStudio-Universal-Editor weiterentwickelt. Vorhandene Zeichenflächen-, Objekt-, Ebenen-, Seiten-, Import- und Exportfunktionen wurden als Basis beibehalten.

## Start

Im Repository-Checkout startet `npm start` den lokalen Server:

```bash
npm start
```

Für das Distributions-ZIP den enthaltenen Ordner `KreativeStudio` entpacken und darin den Python-Server starten:

```bash
cd ~/Downloads/KreativeStudio-Professional/KreativeStudio
python3 -m http.server 8000
```

Anschließend `http://localhost:8000` im Browser öffnen. Zum Beenden im Terminal `Ctrl+C` drücken.

Ein lokaler HTTP-Server wird empfohlen, weil Browser lokale Datei- und Speicherfunktionen bei `file://` unterschiedlich behandeln.

## Kernfunktionen

- Canvas-Arbeitsfläche mit DIN-Papierformaten, Zoom, Raster und Hilfslinien.
- Auswahl, Verschieben, Größenänderung, Drehung und Mehrfachauswahl.
- Text-, Rechteck-, Ellipsen-, Linien-, Freihand-, Pfad-, Pipetten-, Kommentar- und Löschwerkzeug.
- Ebenenliste, Sichtbarkeit, Reihenfolge und Duplizieren.
- Mehrseitige Projekte.
- Import: PNG, JPEG, WebP, SVG, TXT, RTF, PDF und DOCX. PDF-Seiten werden gerastert; DOCX wird als Klartext übernommen.
- Export: PNG, JPG, WebP, SVG, PDF/Druck, HTML, TXT und RTF.
- Undo/Redo, Tastaturkürzel und lokale Autospeicherung.
- Projektdateien mit Endung `.kreativestudio` (JSON-basiert). Alte `.agstudio`-Projekte bleiben als Importquelle vorgesehen.

## Sicherheit und Datenschutz

- Dokumente bleiben grundsätzlich im Browser und werden nicht automatisch an einen KI-Dienst übertragen.
- Projektdateien werden vor dem Öffnen strukturell validiert.
- Eingebettete Bilder in Projektdateien müssen unterstützte Data-URLs sein.
- Bilddateien und Projektdateien haben Größenlimits.
- SVG-Import entfernt aktive bzw. externe Inhalte vor der Anzeige.
- Es gibt keine Serverkomponente, keine Benutzerkonten und keine Cloud-Synchronisierung.
- PDF.js und Mammoth werden bei Bedarf über fest versionierte CDN-Adressen geladen. Diese Importfunktionen benötigen Internetzugang; die externe Lieferkette ist nicht durch lokale Offline-Prüfungen vollständig auditiert.

## Bekannte Grenzen

Dies ist keine vollständige professionelle Desktop-Publishing- oder Office-Suite. Insbesondere fehlen weiterhin strukturtreuer DOCX-/PPTX-Import und -Export, echte Vektorpfad-Bearbeitung, fortgeschrittene Bildretusche, Tabellen-/Diagrammobjekte, Farbmanagement, Preflight und Druckbeschnitt-Vorschau. PDF-Import rastert Seiten. DOCX-Import extrahiert Text. KI-Funktionen sind nicht angebunden und werden nicht als vorhanden dargestellt.

## Prüfungen

Projektprüfungen mit `npm test` ausführen. Weitere Hinweise: `TESTBERICHT.md`, `SECURITY.md` und `INSTALLATION-MACOS.md`. Browserkompatibilität darf nicht aus statischen Prüfungen abgeleitet werden; nicht tatsächlich ausgeführte Tests sind ausdrücklich als offen markiert.
