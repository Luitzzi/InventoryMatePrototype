# InventoryMate Pilot: Hosten und auf dem Pixel installieren

## Was ist drin
| Datei | Zweck |
|---|---|
| `index.html` | Die App (Lebensmittel-PoC, Oberfläche unverändert) mit Speicherung auf dem Gerät |
| `manifest.json` | Name, Icon und Vollbild-Modus für die Installation |
| `sw.js` | Service Worker: App startet auch ohne Internet |
| `icons/` | App-Icons |
| `.htaccess` | Nur für Apache-Webspace: Caching und Sicherheits-Header |

## 1. Hochladen
1. Im Webspace von mate-universe.de einen neuen Ordner anlegen, z. B. `pilot` (ergibt `https://inventory.mate-universe.de/pilot/`).
2. Alle Dateien und den Ordner `icons` per FTP oder Dateimanager des Hosters hineinladen. Die Datei `.htaccess` ist versteckt; im FTP-Programm ggf. „versteckte Dateien anzeigen“ aktivieren.
3. Prüfen, dass die Adresse mit **https://** und Schloss-Symbol lädt. Ohne HTTPS gibt es keine Installation, keine Kamera und keinen Offline-Modus. Falls nötig, im Hoster-Panel ein (kostenloses) Let's-Encrypt-Zertifikat aktivieren.

Der Ordner darf nicht im Unterordner des alten Prototyps liegen, wenn dort bereits eine eigene `sw.js` läuft. Der bisherige Prototyp nutzt keine, es gibt also keinen Konflikt.

## 2. Auf dem Pixel 10 installieren
1. Chrome öffnen und `https://inventory.mate-universe.de/pilot/` aufrufen.
2. Menü **⋮** → **Zum Startbildschirm hinzufügen** → **Installieren**.
3. Die App über das neue Icon starten. Sie läuft im Vollbild und auch offline.
4. Beim ersten Scannen die Kamera erlauben.

## 3. Daten und Backup
- Alle Einträge (Gegenstände, Lebensmittel, Orte, Einkaufszettel, Favoriten, Fotos, Belege) werden sofort auf dem Handy gespeichert (IndexedDB). Es geht nichts an einen Server.
- Beim ersten Start sind Beispieldaten geladen. Für den echten Piloten: Avatar **L** oben rechts → **Mit leerem Inventar starten**.
- Backup: Avatar **L** → **Backup exportieren**. Die JSON-Datei landet im Ordner „Downloads“. Am besten wöchentlich und vor jedem Update; die App zeigt das Datum des letzten Backups.
- Wiederherstellen: Avatar **L** → **Backup importieren** → Datei wählen. Ersetzt alle Daten auf dem Gerät.
- Fotos werden auf max. 1024 px (Belege 1600 px) verkleinert, ca. 100–250 KB pro Foto. PDFs bleiben unverändert.

## Achtung, Datenverlust
Die Daten sind weg, wenn du die App deinstallierst oder in Chrome die Website-Daten von mate-universe.de löschst. Darum regelmäßig exportieren.

## 4. Updates einspielen
1. Neue `index.html` hochladen.
2. In `sw.js` die Zeile `var VERSION = 'pilot-1';` hochzählen (z. B. `pilot-2`) und ebenfalls hochladen.
3. App einmal öffnen und schließen, beim nächsten Start ist die neue Version aktiv. Deine Daten bleiben erhalten.

## Sicherheit
- Die URL ist öffentlich erreichbar, enthält aber keine persönlichen Daten: Die liegen nur auf deinem Handy. Suchmaschinen werden per `noindex` ausgeschlossen.
- Wer die URL kennt, sieht nur die leere App bzw. die Beispieldaten auf seinem eigenen Gerät.
- Nur das Nachschlagen unbekannter EAN-Codes fragt Open Food Facts im Internet ab (nur die EAN wird übertragen).
