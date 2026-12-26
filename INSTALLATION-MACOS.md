# Installation und Start unter macOS

## Voraussetzungen

- macOS mit Python 3 (für den eingebauten HTTP-Server).
- Aktueller Safari-, Chrome-, Firefox- oder Edge-Browser.
- Internetverbindung nur für den optionalen PDF- und DOCX-Import (CDN-Bibliotheken).

## Start

1. `KreativeStudio-Professional.zip` im Finder entpacken.
2. Terminal öffnen.
3. In den entpackten Ordner `KreativeStudio` wechseln. Beispiel:

```bash
cd ~/Downloads/KreativeStudio-Professional/KreativeStudio
python3 -m http.server 8000
```

4. `http://localhost:8000` im Browser öffnen.
5. Server mit `Ctrl+C` beenden.

## Daten

Die automatische Speicherung verwendet den lokalen Browser-Speicher. Zusätzlich regelmäßig über **Speichern** eine Projektdatei `.kreativestudio` herunterladen und sicher ablegen. Browserdaten löschen oder ein anderes Browserprofil verwenden kann lokale Autosaves entfernen.

## Fehlerbehebung

- Bei Portbelegung `python3 -m http.server 8080` starten und `http://localhost:8080` öffnen.
- Bei fehlendem PDF-/DOCX-Import Internetverbindung und CDN-Erreichbarkeit prüfen.
- Wenn der lokale Browser-Speicher voll ist, Projektdatei exportieren und nicht benötigte große Bilder entfernen.
- Keine vertraulichen Projektdateien in öffentliche oder fremde Browserprofile importieren.
# Installation und Start unter macOS

## Voraussetzungen

- macOS mit Python 3 (für den eingebauten HTTP-Server).
- Aktueller Safari-, Chrome-, Firefox- oder Edge-Browser.
- Internetverbindung nur für den optionalen PDF- und DOCX-Import (CDN-Bibliotheken).

## Start

1. `KreativeStudio-Professional.zip` im Finder entpacken.
2. Terminal öffnen.
3. In den entpackten Ordner `KreativeStudio` wechseln und den lokalen Server starten:

```bash
cd ~/Downloads/KreativeStudio-Professional/KreativeStudio
python3 -m http.server 8000
```

Im Repository kann derselbe Server alternativ mit `npm start` gestartet werden.

4. `http://localhost:8000` im Browser öffnen.
5. Server mit `Ctrl+C` beenden.

## Daten

Die automatische Speicherung verwendet den lokalen Browser-Speicher. Zusätzlich regelmäßig über **Speichern** eine Projektdatei `.kreativestudio` herunterladen und sicher ablegen. Browserdaten löschen oder ein anderes Browserprofil verwenden kann lokale Autosaves entfernen.

## Fehlerbehebung

- Bei Portbelegung `python3 -m http.server 8080` starten und `http://localhost:8080` öffnen.
- Bei fehlendem PDF-/DOCX-Import Internetverbindung und CDN-Erreichbarkeit prüfen.
- Wenn der lokale Browser-Speicher voll ist, Projektdatei exportieren und nicht benötigte große Bilder entfernen.
- Keine vertraulichen Projektdateien in öffentliche oder fremde Browserprofile importieren.
