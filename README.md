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

Das Onyx-Formular auf `/kontakt` übermittelt Anfragen als JSON per POST an `https://api.byangama.de/api/v1/public/contact`. Der Browser sendet dabei keine Cookies mit und folgt keinen Weiterleitungen. Die Content Security Policy gestattet Verbindungen zur eigenen Seite und zu genau diesem API-Pfad. Für die Veröffentlichung muss die API vorher die Anfragen von `https://byangama.de` einschließlich des CORS-Preflights unterstützen.

Die öffentliche Kontaktadresse steht in `src/content.ts`. Der SMMC-Server legt den Empfänger fest und übergibt die Nachricht per authentifiziertem STRATO-SMTP an das Gmail-Postfach. Änderungen der Adresse müssen im Portfolio, im Backend und in den dazugehörigen Tests abgestimmt werden. Die Versandbestätigung zeigt die Annahme durch den Mailserver an. Die Zustellung im Posteingang bleibt davon unabhängig.

Die Datei `public/kontakt.php` muss im Build enthalten bleiben. Sie ersetzt die frühere Versandlogik auf dem Webspace und gibt HTTP 410 zurück. Alte Browserfassungen erhalten so einen Fehler und können keine zweite Versandstrecke nutzen.

`node scripts/test-contact.mjs` prüft den Formularversand mit Node.js 24 und simulierten API-Antworten. Die Quellprüfung führt diesen Test automatisch aus. Es werden keine Netzwerkanfragen gestellt oder E-Mails versandt.
