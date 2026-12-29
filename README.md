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

Die Seite `/kontakt` verwendet Onyx und sendet JSON an `/kontakt.php` auf derselben Domain. Vite kopiert den PHP-Endpunkt aus `public` in den Build. Für die Zustellung muss der Webspace PHP 8 mit der lokalen Mailfunktion und einem beschreibbaren temporären Verzeichnis außerhalb des Webroots bereitstellen. Vite allein führt den Versand nicht aus.

Der öffentliche Kontakt steht in `src/content.ts`. Die Zieladresse ist in `public/kontakt.php` fest vorgegeben. Bei einer Änderung beide Stellen sowie die Testwerte anpassen. Als technischer Absender dient eine Adresse unter byangama.de. Antworten gehen über `Reply-To` an die geprüfte Adresse aus dem Formular. Es werden keine automatischen Antworten versandt.

`node scripts/test-contact.mjs` prüft den Endpunkt mit PHP 8 und einem lokalen Testpostfach. Der Test deaktiviert den echten Mailversand. `PHP_BINARY` kann auf eine separate PHP-Installation zeigen. Eine erfolgreiche Antwort bestätigt die Annahme durch den Mailer. Die tatsächliche Zustellung beim Empfänger lässt sich erst nach der Veröffentlichung prüfen.

[Hinweise zum Mailversand bei STRATO](https://www.strato.de/faq/webshop/bounce-meldungen-bei-webshops/)
