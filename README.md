# Portfolio-Deploykopie

Der öffentliche Quellstand wird im eigenständigen Repository [AnGaMa666/Portfolio](https://github.com/AnGaMa666/Portfolio) gepflegt. Diese Kopie bleibt bis zum Umzug der STRATO-Secrets im Twitch-Repository, damit der vorhandene Produktions-Workflow `byangama.de` veröffentlichen kann. Änderungen am Portfolio müssen in beiden Repositories synchron gehalten werden.

Die sichtbaren Seiten sind Vue-3-Komponenten mit TypeScript. Vite verwendet nur `index.html` als technische Einstiegsschale; Startseite und Rechtsseiten werden anhand der URL durch Vue gerendert. Apache leitet `/kontakt`, `/impressum`, `/datenschutz`, `/nutzungsbedingungen` und `/datenloeschung` intern auf die Vue-App. Die Rechtsseiten kennzeichnen offene Pflichtangaben direkt mit `[DEINE ANGABE: ...]` und `[PRÜFEN: ...]`. Vor App-Reviews müssen insbesondere die Daten des Impressumsservices, Kontaktwege, Empfänger, Drittland-Übermittlungen, Speicherfristen und das Löschverfahren ergänzt und geprüft werden.

## Lokal prüfen

Im Repository-Stamm:

```bash
npm ci
npm test
npm run build
```

Der manuelle Workflow `.github/workflows/portfolio-deploy.yml` verwendet die vorhandenen STRATO-Secrets aus dem GitHub-Environment `production`. Er prüft vor dem Upload den Zielpfad `/portfolio`, legt beim ersten Veröffentlichen nur bei erkannter STRATO-Reservierungsseite eine neue `index.html` an und prüft danach Startseite, Assets, Impressum und Datenschutz live. Der Upload nutzt denselben Paramiko-SFTP-Client wie die Web-App, schreibt die Startseite zuletzt und hält vorherige Root-Dateien für einen Rollback bereit.

## Kontaktformular

Das Formular nimmt nur Klartext an. Es blockiert Dateien und Bilder beim Einfügen und Ablegen und erhält den bisherigen Entwurf. Die Textfelder übernehmen aus formatiertem Text die Klartextfassung. Der Browser lädt keine Anhänge hoch.

Das Onyx-Formular auf `/kontakt` übermittelt Anfragen als JSON per POST an `https://api.byangama.de/api/v1/public/contact`. Der Browser sendet dabei keine Cookies mit und folgt keinen Weiterleitungen. Die Content Security Policy gestattet Verbindungen zur eigenen Seite und zu genau diesem API-Pfad. Für die Veröffentlichung muss die API vorher die Anfragen von `https://byangama.de` einschließlich des CORS-Preflights unterstützen.

Die Bestätigung zeigt den Eingang im SMMC-Posteingang an. Nur der Inhaber kann die Nachrichten dort lesen. SMMC speichert Antwortadresse, Nachricht und interne Notizen verschlüsselt. Die Aufbewahrungsfrist beträgt standardmäßig 30 Tage ab Eingang und lässt sich auf höchstens 90 Tage einstellen. Einzelne Nachrichten lassen sich früher löschen. Alle 15 Minuten entfernt SMMC abgelaufene Einträge.

Die öffentliche Kontaktadresse in `src/content.ts` und der feste Empfänger optionaler Benachrichtigungen bleiben `angamavt@gmail.com`. SMMC sendet die Kopie über authentifiziertes STRATO-SMTP mit der separaten Absenderadresse `SMMC-Support@byangama.de`. Die geprüfte Adresse aus dem Formular dient als Antwortadresse. Ein Fehler bei der Benachrichtigung ändert die Bestätigung im Formular nicht.

Standardmäßig sind fünf gültige Anfragen pro IP-Adresse in 60 Minuten und insgesamt 40 in 15 Minuten möglich. Beide Höchstwerte sind in SMMC einstellbar. Mit der fünften Anfrage pro IP-Adresse beginnt bei den Standardeinstellungen eine volle Stunde Pause. Abgewiesene Anfragen verlängern sie nicht. SMMC speichert Zeitpunkte und pseudonyme Kennungen zur Begrenzung in der Datenbank. Einträge laufen spätestens nach zwei Stunden ab und werden bei der nächsten Prüfung oder der automatischen Bereinigung alle 15 Minuten gelöscht. Bei HTTP 429 bleibt der eingegebene Text erhalten. Wenn der Browser die Restzeit in `Retry-After` lesen kann, zeigt das Formular sie auf volle Minuten aufgerundet an.

Apache beantwortet Anfragen an den früheren Pfad `/kontakt.php` für alle HTTP-Methoden direkt mit HTTP 410 (Gone). Die Regel in `public/.htaccess` steht vor allen Weiterleitungen. Die Prüfung schließt PHP-Dateien in `public/` und `dist/` aus.

`node scripts/test-contact.mjs` prüft den Formularversand mit Node.js 24 und simulierten API-Antworten. Die Quellprüfung führt diesen Test automatisch aus. Es werden keine Netzwerkanfragen gestellt oder E-Mails versandt.
