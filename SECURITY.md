# Sicherheits- und Datenschutznotizen

## Durchgeführte Härtungen

- Projektimport prüft erforderliche Grundstruktur, Seitengrößen, Objektarten, Objektanzahl und numerische Werte.
- Eingebettete Bildquellen werden auf lokale Data-URLs unterstützter Rasterformate begrenzt.
- Projektdateien (30 MB), importierte Dateien (25 MB), Bilder (20 MB) und SVG-Dateien (5 MB) sind größenbegrenzt.
- SVG-Import entfernt Skripte, `foreignObject`, eingebettete aktive Elemente, Event-Handler, externe Links und CSS-URL-Verweise.
- Bilddekodierung und Bildabmessungen werden vor der Aufnahme ins Dokument geprüft.
- Projekt- und Bilddateien werden lokal verarbeitet; es gibt keine automatische Übertragung an einen KI-Dienst.

## Grenzen / Restrisiken

- Dies ist eine clientseitige Anwendung ohne serverseitige Authentifizierung oder Zugriffskontrolle. Wer Zugriff auf das Browserprofil oder den Rechner hat, kann lokale Daten erreichen.
- Der lokale Speicher ist kein Backup und bietet keine Verschlüsselung.
- PDF.js und Mammoth werden bei Bedarf aus einem CDN geladen. Ihre Laufzeitdateien und die gesamte externe Lieferkette wurden nicht unabhängig auditiert; für Offline- oder Hochsicherheitsbetrieb müssten die Bibliotheken lokal vendort und mit eigener Integritäts-/Update-Strategie gepflegt werden.
- CSP, Subresource Integrity und serverseitige Upload-Prüfung sind in dieser rein statischen Auslieferung nicht vollständig eingerichtet.
- Ein vollständiger Penetrationstest oder eine externe Abhängigkeits-Schwachstellenanalyse wurde nicht durchgeführt.

## Betriebsempfehlungen

- Nur aus vertrauenswürdigen Quellen stammende Projektdateien öffnen.
- macOS und Browser aktuell halten.
- Keine vertraulichen Dateien auf gemeinsam genutzten Geräten bearbeiten.
- Projektdateien regelmäßig extern sichern.
