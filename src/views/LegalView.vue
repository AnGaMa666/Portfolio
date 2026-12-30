<script setup lang="ts">
import { computed } from "vue";
import { contactEmail } from "../content";
import { OnyxAccordion, OnyxAccordionItem, OnyxHeadline, OnyxInfoCard, OnyxLink } from "sit-onyx";

type LegalPage = "impressum" | "datenschutz" | "nutzungsbedingungen" | "datenloeschung";
const props = defineProps<{ kind: LegalPage }>();
const title = computed(() => ({
  impressum: "Impressum",
  datenschutz: "Datenschutz",
  nutzungsbedingungen: "Nutzungsbedingungen",
  datenloeschung: "Datenlöschung",
})[props.kind]);
</script>

<template>
  <article class="wrap legal-page" aria-labelledby="legal-title">
    <header>
      <p class="legal-kicker">AnGaMa / Rechtliches</p>
      <OnyxHeadline id="legal-title" is="h1">{{ title }}.</OnyxHeadline>
    </header>

    <template v-if="kind === 'impressum'">
      <OnyxInfoCard color="warning">Noch unvollständig. Die Anbieterkennzeichnung ist ein Entwurf. Die markierten Angaben sind noch offen.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">Anbieterkennzeichnung</OnyxHeadline>
        <p>Dieses Impressum gilt für das Portfolio unter byangama.de und das Social Media Management Center (SMMC) unter app.byangama.de.</p>
        <dl class="legal-facts">
          <div><dt>Öffentlicher Auftritt</dt><dd>AnGaMa</dd></div>
          <div><dt>Anbieter</dt><dd class="legal-missing">[DEINE ANGABE: rechtlich zutreffende Anbieterbezeichnung und gegebenenfalls Rechtsform und Vertretung]</dd></div>
          <div><dt>Ladungsfähige Anschrift</dt><dd class="legal-missing">[DEINE ANGABE: freigegebene Geschäfts- oder Zustellanschrift einschließlich nötiger Adresszusätze]</dd></div>
          <div><dt>Kontakt</dt><dd><OnyxLink target="_self" :href="'mailto:' + contactEmail">{{ contactEmail }}</OnyxLink><br /><OnyxLink href="/kontakt">Kontaktformular</OnyxLink></dd></div>
          <div><dt>Datenlöschung</dt><dd>Für Löschanfragen gibt es eine <OnyxLink href="/datenloeschung">Anleitung mit E-Mail-Kontakt</OnyxLink>.</dd></div>
          <div><dt>Weitere Angaben</dt><dd class="legal-missing">[PRÜFEN: soweit zutreffend Register und Registernummer, Umsatzsteuer-ID oder Wirtschafts-ID, zuständige Aufsicht und berufsbezogene Angaben]</dd></div>
          <div><dt>Redaktionelle Verantwortung</dt><dd class="legal-missing">[PRÜFEN: ob journalistisch-redaktionelle Angebote vorliegen und Angaben nach § 18 Abs. 2 MStV erforderlich sind]</dd></div>
        </dl>
      </section>
      <p>Die Angaben zum rechtlichen Anbieter und zur Zustellung stehen noch aus.</p>
    </template>

    <template v-else-if="kind === 'datenschutz'">
      <OnyxInfoCard color="warning">Noch unvollständig. Die markierten Punkte sind offen. Die technischen Angaben beschreiben den geprüften Testbetrieb von SMMC.</OnyxInfoCard>
      <section aria-labelledby="privacy-video-title">
        <OnyxHeadline is="h2" id="privacy-video-title">Datenschutz in 20 Sekunden</OnyxHeadline>
        <p>Diese kurze Erklärung ergänzt den Text darunter. Das Video liegt auf byangama.de und startet nur, wenn du es abspielst.</p>
        <video class="legal-video" controls preload="none" playsinline aria-label="Kurze visuelle Erklärung zum Datenschutz bei SMMC">
          <source src="/privacy-explainer.webm" type="video/webm" />
          <track src="/privacy-explainer-de.vtt" kind="captions" srclang="de" label="Deutsche Untertitel" default />
          Dein Browser kann das Video nicht abspielen. Die Textfassung steht direkt darunter.
        </video>
        <OnyxAccordion class="legal-transcript">
          <OnyxAccordionItem value="transcript">
            <template #header>Textfassung des Videos lesen</template>
            <ol>
              <li>Für den Zugang verarbeitet SMMC E-Mail-Adresse, Benutzername, Anzeigename, Passwort-Hash und Sitzungsdaten.</li>
              <li>Du verbindest Plattformen aktiv. YouTube liefert mit Lesezugriff Kanal- und Live-Daten; SMMC veröffentlicht dort nichts.</li>
              <li>Notwendige Cookies schützen die Anmeldung. Der eingebettete Twitch-Chat lädt erst nach deiner Zustimmung.</li>
              <li>Verbindungen und Cookie-Auswahl kannst du ändern. Vollständige Hinweise und noch offene Angaben stehen auf dieser Datenschutzseite.</li>
            </ol>
          </OnyxAccordionItem>
        </OnyxAccordion>
      </section>
      <section>
        <OnyxHeadline is="h2">1. Verantwortlicher und Kontakt</OnyxHeadline>
        <p>Diese Hinweise gelten für byangama.de, die Web-App unter app.byangama.de und die SMMC-Schnittstelle unter api.byangama.de. Die Identität des Verantwortlichen ist im <OnyxLink href="/impressum">Impressum</OnyxLink> noch zu ergänzen.</p>
        <p>Für Datenschutzanfragen erreichst du mich unter <OnyxLink target="_self" :href="'mailto:' + contactEmail">{{ contactEmail }}</OnyxLink> oder über das <OnyxLink href="/kontakt?thema=datenschutz">Kontaktformular für Datenschutzanfragen</OnyxLink>.</p>
        <OnyxHeadline id="kontakt" is="h3">E-Mail und Kontaktformular</OnyxHeadline>
        <p>Das Kontaktformular übermittelt deine E-Mail-Adresse, das gewählte Thema und deine Nachricht an api.byangama.de. Ich nutze die Angaben, um deine Anfrage zu bearbeiten und dir zu antworten. Nur ich als Inhaber kann den Kontaktposteingang in SMMC öffnen.</p>
        <p>SMMC speichert deine Antwortadresse, den Nachrichtentext und meine Bearbeitungsnotizen verschlüsselt. Zum Eintrag gehören auch Thema, Eingangszeit, Bearbeitungsstand und der Status der E-Mail-Benachrichtigung.</p>
        <p>Standardmäßig bleiben Anfragen 30 Tage ab Eingang in SMMC. Ich kann die Frist auf bis zu 90 Tage einstellen und einzelne Anfragen früher löschen. Alle 15 Minuten prüft SMMC, welche Einträge abgelaufen sind, und löscht sie.</p>
        <p>Die Bestätigung im Formular bedeutet, dass deine Nachricht im SMMC-Posteingang angekommen ist. Wenn ich E-Mail-Benachrichtigungen aktiviert habe, sendet SMMC mir zusätzlich eine Kopie mit deiner Antwortadresse über STRATO an mein Gmail-Postfach bei Google. Auch wenn diese E-Mail ausbleibt, kann ich deine Anfrage in SMMC lesen.</p>
        <p>Direkte E-Mails und Kopien aus dem Formular bleiben im Gmail-Postfach, solange sie für die Bearbeitung, Rückfragen oder bestehende Aufbewahrungspflichten nötig sind. Die automatische Löschung in SMMC betrifft nur den dortigen Eintrag. Hinweise zu Sicherungskopien findest du in Abschnitt 7.</p>
        <OnyxHeadline is="h3">Schutz vor Missbrauch des Formulars</OnyxHeadline>
        <p>Standardmäßig sind pro IP-Adresse fünf gültige Anfragen innerhalb von 60 Minuten möglich. Mit der fünften beginnt eine einstündige Pause. Abgewiesene Anfragen verlängern sie nicht. Für alle zusammen gilt zusätzlich ein Limit von 40 Anfragen in 15 Minuten. Ich kann beide Grenzwerte in SMMC anpassen.</p>
        <p>Für diese Prüfung speichert SMMC Zeitpunkte und eine aus der IP-Adresse abgeleitete pseudonyme Kennung in der Datenbank. Die Zähleinträge laufen spätestens nach zwei Stunden ab. SMMC löscht abgelaufene Einträge bei der nächsten Prüfung oder bei der automatischen Bereinigung alle 15 Minuten. Informationen zu den Zugriffsprotokollen findest du in Abschnitt 2.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">2. Hosting und Seitenaufrufe</OnyxHeadline>
        <p>Die STRATO GmbH mit Sitz in Berlin stellt den Webspace für Portfolio und Web-App sowie den virtuellen Server für die SMMC-API und die Datenbank bereit. Beim Seitenaufruf werden unter anderem IP-Adresse, Zeitpunkt, angeforderte Adresse und Browserinformationen verarbeitet. So können wir die Seiten ausliefern, Fehler erkennen und Angriffe abwehren. Darin liegt unser berechtigtes Interesse, soweit die Verarbeitung auf Art. 6 Abs. 1 Buchst. f DSGVO beruht.</p>
        <p>Für den Webspace beschreibt STRATO in seinen <OnyxLink href="https://www.strato.de/faq/hosting/wo-finde-ich-eine-statistik-ueber-die-zugriffe-auf-meine-internetseite/" target="_blank" rel="noopener noreferrer">Hinweisen zu Zugriffsstatistiken</OnyxLink> ein Logarchiv für die letzten sechs Wochen. Darin sind IP-Adresse beziehungsweise Rechnername anonymisiert. Zusammengefasste Statistiken können länger verfügbar sein.</p>
        <p>Die API führt eigene Zugriffsprotokolle. Dazu gehören Zeitpunkt, Verbindungsdaten, Anfrage und Antwortstatus. Die Anmelderückleitungen der verbundenen Plattformen sind davon ausgenommen. Für die laufenden Dienste auf dem Server werden die Protokolle nach Größe gewechselt. Je Dienst sind bis zu fünf Dateien zu je 10 MB vorgesehen. Die Speicherdauer hängt vom Umfang der Einträge ab.</p>
        <p>Das Portfolio lädt Schriften, Bilder und das Datenschutzvideo ohne externe Analyse- oder Werbeskripte. Die Links zu Elchi Studios, Lurkguard und den externen Profilen öffnen die jeweilige Website erst beim Anklicken.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">3. Konto, Team und Sicherheit</OnyxHeadline>
        <p>Für Registrierung und Anmeldung verarbeitet SMMC deine E-Mail-Adresse, deinen Benutzernamen, Anzeigenamen, Passwort-Hash, Bestätigungsstatus und Sitzungsdaten. Im Arbeitsbereich (Workspace) werden Mitgliedschaften, Rollen, Einladungen und Einstellungen verwaltet. Bestätigungs-, Wiederherstellungs- und Einladungsnachrichten versenden wir über den SMTP-Dienst von STRATO.</p>
        <p>Die Verarbeitung dient der Bereitstellung des angeforderten Kontos und der Zusammenarbeit im Team. Wir schützen außerdem Konten und den Dienst vor Missbrauch. Je nach Zweck kommen Art. 6 Abs. 1 Buchst. b und f DSGVO in Betracht.</p>
        <dl class="legal-facts">
          <div><dt>Sitzung</dt><dd>Höchstens sieben Tage, bei Abmeldung oder Widerruf kürzer.</dd></div>
          <div><dt>E-Mail-Bestätigung</dt><dd>Der Link gilt 24 Stunden.</dd></div>
          <div><dt>Passwort zurücksetzen</dt><dd>Der Link gilt 15 Minuten.</dd></div>
          <div><dt>Workspace-Einladung</dt><dd>Die Einladung gilt sieben Tage.</dd></div>
        </dl>
        <p>Diese Zeiten begrenzen die Nutzung der Links und Sitzungen. Zugehörige Daten können darüber hinaus gespeichert bleiben. Eine Abmeldung oder längere Inaktivität löscht das Konto nicht.</p>
        <p>SMMC hält den Zeitpunkt und Ergebnis von Anmeldeversuchen sowie Hashwerte der eingegebenen Kennung und gegebenenfalls der IP-Adresse fest. Bei Sitzungen können Hashwerte der IP-Adresse und Browserkennung hinzukommen. In der getrennten Sicherheitshistorie bleiben Ereignisse, Zeitpunkte, technische Kennungen und weitere Angaben zum Vorgang auch nach der Kontolöschung erhalten.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">4. Verbundene Plattformen und Inhalte</OnyxHeadline>
        <p>Du wählst aus, welche Dienste du mit SMMC verbindest. Die angefragten Zugriffsrechte hängen vom Dienst und der Rolle des Kontos ab. Je nach Funktion verarbeitet SMMC Profil- und Kontokennungen, Berechtigungen, Inhalte und Ereignisse.</p>
        <dl class="legal-facts">
          <div><dt>Twitch</dt><dd>Je nach Kanal- oder Bot-Konto etwa Chat lesen und Nachrichten senden, Abos und Follower abrufen, Zeitplan und Kanalangaben bearbeiten, Clips erstellen und den Chat moderieren.</dd></div>
          <div><dt>Spotify</dt><dd>Profil und Wiedergabe abrufen, Wiedergabe steuern, private Playlists lesen und öffentliche oder private Playlists bearbeiten.</dd></div>
          <div><dt>Instagram (Meta)</dt><dd>Angaben des verbundenen professionellen Kontos abrufen und Inhalte veröffentlichen.</dd></div>
          <div><dt>TikTok</dt><dd>Basisprofil und Videobeiträge. Der getrennte Testzugang ist für private Testbeiträge vorgesehen.</dd></div>
          <div><dt>YouTube (Google)</dt><dd>Nur Lesezugriff auf Kanal- und Live-Daten. Einzelheiten stehen unten.</dd></div>
          <div><dt>Google Kalender</dt><dd>Für den Streamplan kann SMMC auf Termine in Kalendern zugreifen, die dir gehören, und Termine anlegen oder ändern.</dd></div>
          <div><dt>StreamElements</dt><dd>Im Bot-Center kannst du eine Kanal-ID und einen Zugangsschlüssel für den verbundenen Kanal hinterlegen.</dd></div>
          <div><dt>Discord</dt><dd>Ein eingerichteter Webhook kann Streampläne oder Moderationsmeldungen an den gewählten Kanal senden. Je nach Meldung werden Zeitpunkt, Twitch-Login und Maßnahme übermittelt.</dd></div>
          <div><dt>LurkGuard</dt><dd>Bereits beim Start des Tests übermittelt SMMC die ausgewählten Twitch-IDs dauerhaft gesperrter Konten an LurkGuard. Erst nach einer weiteren Bestätigung meldet SMMC die gefilterte Auswahl an das Netzwerk.</dd></div>
        </dl>
        <OnyxHeadline is="h3">Zugriff und Medienlinks</OnyxHeadline>
        <p>SMMC speichert Zugangsschlüssel für die verbundenen Konten verschlüsselt auf dem Server. Je nach Dienst lassen sich abgelaufene Zugriffsschlüssel automatisch erneuern. Die Verbindung kann deshalb über die Laufzeit eines einzelnen Schlüssels hinaus bestehen bleiben.</p>
        <p>Wenn du eine Funktion auslöst oder eine Automatisierung aktivierst, kann SMMC Texte, Medien oder Ereignisdaten an die gewählte Plattform senden. Für den Abruf von Beitragsbildern und Videos durch Instagram stellt SMMC individuelle Medienlinks bereit. Wer den jeweiligen Link kennt, kann die Datei bereits vor dem Veröffentlichen ohne SMMC-Anmeldung abrufen.</p>
        <p>Bei einem neuen Upload bereinigt SMMC entsprechende Beitragsmedien, die älter als 30 Tage sind. Bei Bildern geschieht das auch beim Öffnen der Bilderliste. Dateien für laufende Veröffentlichungen bleiben erhalten. Ohne erneuten Aufruf kann sich die Löschung verzögern.</p>
        <OnyxHeadline is="h3">Chat und Bot-Aufträge</OnyxHeadline>
        <p>Bei aktivierter Chatprotokollierung können Kanal, Nutzerkennung, Login, Anzeigename, Nachricht, Ereignisart und Zeitpunkt gespeichert werden. Protokolleinträge laufen 30 Tage nach dem Ereignis ab. Die Bereinigung erfolgt beim nächsten gültigen Import. Abgeschlossene Aufträge im Bot-Center werden nach 30 Tagen beim nächsten Abruf durch den verbundenen Agenten bereinigt.</p>
        <OnyxHeadline is="h3">Twitch-Statistik und Follows</OnyxHeadline>
        <p>Die Twitch-Zuschauerstatistik umfasst je nach Paket und Freigabe einen bis sieben Tage. Für Abo-Momentaufnahmen sowie die dazugehörigen Import- und Abgleichdaten gilt bei der Bereinigung ein Zeitfenster von 28 Tagen. Für Chat- und Follow-Daten gelten eigene Fristen.</p>
        <p>Öffnest du als Workspace-Inhaber die Follower- oder Entfollowerliste, gleicht SMMC die Follower des verbundenen Twitch-Kanals mit deiner Freigabe regelmäßig ab. Nur Workspace-Inhaber mit Zugriff auf diese Funktion sehen die Listen. SMMC ruft Login und Anzeigename für die Anzeige jeweils aktuell bei Twitch ab. Der Zwischenspeicher für aktuelle Follower und noch ungeklärte Abgänge enthält pro Beobachtung für höchstens 24 Stunden die Twitch-ID, den von Twitch gemeldeten Beginn des Follows und die Prüfzeitpunkte.</p>
        <p>Bestätigte Abgänge speichert SMMC pro Kanal ohne festes Ablaufdatum. Dazu gehören die Twitch-ID, der Beginn des Follows, sofern bekannt, sowie die Zeitpunkte des Vergleichs und der Bestätigung. Auch bei Vergleichen mit früheren Listen speichert SMMC nur belegte Zeitangaben. Daraus berechnet SMMC für berechtigte Inhaber den Zeitraum, in dem das Konto entfolgt ist, und die mögliche Follow-Dauer. Twitch teilt den genauen Zeitpunkt des Entfolgens nicht mit. Beim nächsten erfolgreichen Abgleich entfernt SMMC einen Eintrag, wenn das Konto wieder folgt oder Twitch das Profil nicht mehr zurückgibt. Ein Wechsel zu einem kleineren Paket pausiert den Abgleich, sobald das Paket die Listen nicht mehr umfasst. Trennst du den Kanal, wechselst du zu einem anderen Twitch-Konto oder widerrufst du die erforderliche Freigabe, löscht SMMC die zugehörigen Einträge, sobald es die Änderung erkennt.</p>
        <OnyxHeadline is="h3">YouTube-Daten</OnyxHeadline>
        <p>Bei YouTube fragt SMMC nur Lesezugriff an. Nach dem Verbinden speichert SMMC Kanal-ID, Kanalname, Verbindungszeit und verschlüsselte OAuth-Zugangstoken im Workspace. Kanalstatistik, Live-Status und bis zu 20 zuletzt verfügbare Super-Chat- oder Super-Sticker-Ereignisse aus den letzten 30 Tagen werden beim Aufruf abgerufen. Die Anwendung übernimmt daraus Betrag, Währung, Zeitpunkt und Ereigniskennung, aber keinen Nachrichtentext oder Zuschauernamen; diese Live-Daten werden nicht als eigene Einnahmenbuchung gespeichert. Die Angaben stammen aus <OnyxLink href="https://developers.google.com/youtube/v3" target="_blank" rel="noopener noreferrer">YouTube API Services</OnyxLink>. Ergänzend gelten die <OnyxLink href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzhinweise von Google</OnyxLink>.</p>
        <OnyxHeadline is="h3">Verbindungen trennen</OnyxHeadline>
        <p>Unter „Verbindungen“ kannst du die jeweilige Plattform trennen. Du kannst SMMC den Zugriff zusätzlich beim jeweiligen Anbieter entziehen, bei Google etwa in den <OnyxLink href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Kontoeinstellungen</OnyxLink>. Beim Trennen von YouTube fordert SMMC den Widerruf bei Google an und entfernt die lokale Verbindung auch bei einem Fehler. Beim Trennen von Google Kalender entfernt SMMC die lokale Berechtigung, damit eine separate YouTube-Verbindung bestehen bleiben kann.</p>
        <p>Ein externer Widerruf führt nicht bei jedem Dienst sofort zur Löschung der lokalen Verbindung. SMMC prüft Twitch-Verbindungen regelmäßig und entfernt als ungültig erkannte Zugänge. Bereits veröffentlichte Beiträge und versandte Nachrichten bleiben auf der Zielplattform bestehen. Für die Verarbeitung durch den jeweiligen Dienst gelten dessen eigene Datenschutzhinweise.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">5. Einnahmen und Steuerunterlagen</OnyxHeadline>
        <p>Als Inhaber des Workspace kannst du Einnahmen und Auszahlungen erfassen, Abrechnungen als CSV importieren und aktive Vorgänge eines Jahres als CSV exportieren. Dazu verarbeitet SMMC unter anderem Quelle, Betrag, Währung, Datum, Zweck und Anbieterreferenz. Die Übersicht und der Export dienen deiner eigenen Verwaltung. SMMC erstellt keine verbindliche steuerliche Bewertung.</p>
        <p>Bei einem bestätigten Import speichert SMMC die übernommenen Vorgänge, Dateiname, Zeitpunkt, Zähler und einen digitalen Fingerabdruck der Datei. Die CSV-Originaldatei wird im Einnahmenbereich nicht aufbewahrt. SMMC erkennt doppelte Vorgänge an Quelle und Anbieterreferenz.</p>
        <p>Änderungen und Stornos bleiben in der Historie nachvollziehbar. Stornierte Vorgänge erscheinen weder in der aktiven Liste noch im Jahresexport. Beim Löschen eines persönlichen Workspace im Zuge der Kontolöschung werden dessen Einnahmendaten aus der aktiven Datenbank entfernt. Sichere benötigte Originalbelege und Exporte vorher separat.</p>
        <p class="legal-missing">[PRÜFEN: Aufbewahrung und Löschung von Einnahmendaten im bestehenden Workspace sowie gegebenenfalls einschlägige steuerliche Pflichten]</p>
      </section>
      <section>
        <OnyxHeadline is="h2">6. Cookies, lokaler Speicher und externe Einbettungen</OnyxHeadline>
        <p>Wenn du im Portfolio Hell oder Dunkel auswählst, speichert dein Browser diese Einstellung lokal unter <code>portfolio:color-scheme</code>. Mit der Systemeinstellung entfernst du die gespeicherte Auswahl.</p>
        <p>Für Anmeldung und Schutz vor unerwünschten Änderungen verwendet SMMC die technisch notwendigen Cookies <code>smm_session</code> und <code>XSRF-TOKEN</code>. Sie sind auf HTTPS beschränkt; das Sitzungscookie ist nur serverseitig lesbar. Die Auswahl für optionale Inhalte wird unter <code>smmc.cookie-consent.v1</code> höchstens 180 Tage im Browser gespeichert. Lokale Entwürfe und Workspace-Einstellungen können beim Verwenden der entsprechenden Funktionen im Browser liegen. Wenn du OBS über den Browser verbindest, speichert dieser unter <code>smmc.obs-browser-ack.[Workspace-ID]</code> nur die Kennung und den Bearbeitungsstand des letzten OBS-Auftrags, damit er nach einem Neuladen nicht doppelt ausgeführt wird. Der Kopplungsschlüssel und das lokale OBS-Passwort werden dabei nicht gespeichert.</p>
        <p>Der eingebettete Twitch-Chat wird erst nach deiner Zustimmung und dem Öffnen geladen. Dann baut dein Browser eine Verbindung zu Twitch auf, das eigene Daten speichern kann. Die Zustimmung lässt sich über „Cookie-Einstellungen“ ändern. SMMC setzt nach aktuellem Stand keine Analyse- oder Marketing-Cookies ein. Technisch notwendige Speicherungen richten sich nach § 25 Abs. 2 TDDDG; für die optionale Einbettung wird eine Einwilligung eingeholt.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">7. Empfänger, Drittstaaten und Speicherdauer</OnyxHeadline>
        <p>STRATO verarbeitet die technischen Daten für Webhosting und Serverbetrieb sowie Empfängeradresse und Nachricht beim Versand von Systemmails. Die Verarbeitung von Kontaktanfragen ist in Abschnitt 1 beschrieben. Bei der Nutzung der in Abschnitt 4 beschriebenen Funktionen erhalten die jeweiligen Dienste die dafür übermittelten Daten.</p>
        <OnyxHeadline is="h3">Kündigungen und Abrechnungstests</OnyxHeadline>
        <p>Das <OnyxLink href="https://app.byangama.de/kuendigen" target="_self" :with-external-icon="false">Kündigungsformular im Testbetrieb</OnyxLink> erfasst auch ohne Anmeldung die eingegebenen Angaben zur Person, E-Mail-Adresse, Vertragsnummer und Kündigungsart sowie gegebenenfalls Grund und Wunschtermin. Zum Vorgang gehören Eingangszeit, Vorgangsnummer und Bearbeitungsstand. Die Angaben dienen der Bestätigung und manuellen Prüfung. Der getrennte Posteingang wird regelmäßig bereinigt, wenn die Bearbeitung mehr als 90 Tage zurückliegt. Die Frist beginnt mit der Bearbeitung.</p>
        <p>Für Abrechnungstests wird Stripe in einer Testumgebung eingesetzt. SMMC speichert dabei technische Kennungen und Verweise auf Testbelege. Der Test erzeugt keine echte Zahlung. Verwende dafür ausschließlich Testdaten.</p>
        <OnyxHeadline is="h3">Sicherungen und Datenübermittlung</OnyxHeadline>
        <p>Die Datenbank wird täglich gesichert. Nach einer erfolgreichen Sicherung bereinigt das Sicherungsskript ältere lokale Kopien. Die Voreinstellung beträgt 14 Tage. Wegen der Zählung voller Tage werden Kopien frühestens nach 15 vollen Tagen entfernt. Bei ausbleibenden Sicherungen kann es länger dauern. Eine Kontolöschung entfernt Daten aus bestehenden Sicherungen daher nicht sofort.</p>
        <p>Einzelne Dienstleister können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten. Welche Übermittlungen stattfinden, hängt auch von den genutzten Diensten ab.</p>
        <p class="legal-missing">[DEINE ANGABE/PRÜFEN: gegebenenfalls Datenschutzbeauftragter, weitere Dienstleister und Vertragsunterlagen, tatsächliche Drittländer und Garantien sowie Rechtsgrundlagen je Funktion]</p>
        <p class="legal-missing">[PRÜFEN: Fristen für Sicherheitsdaten, inaktive Konten, alte Einladungen und Verbindungen nach externem Widerruf sowie zusätzliche Sicherungskopien]</p>
      </section>
      <section>
        <OnyxHeadline is="h2">8. Deine Rechte</OnyxHeadline>
        <p>Du kannst je nach Fall Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit oder Widerspruch verlangen. Eine Einwilligung kannst du jederzeit für die Zukunft widerrufen. Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren. Anfragen kannst du an <OnyxLink target="_self" :href="'mailto:' + contactEmail">{{ contactEmail }}</OnyxLink> oder über das <OnyxLink href="/kontakt?thema=datenschutz">Kontaktformular</OnyxLink> richten. Die <OnyxLink href="/datenloeschung">Anleitung zur Datenlöschung</OnyxLink> beschreibt, wie du dein Konto löschst oder eine Verbindung trennst.</p>
      </section>
    </template>

    <template v-else-if="kind === 'nutzungsbedingungen'">
      <OnyxInfoCard color="warning">Entwurf für den Testbetrieb. Die Anbieterangaben und die markierten Bedingungen sind noch offen.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">1. Anbieter und Dienst</OnyxHeadline>
        <p>SMMC ist eine Webplattform für Creator und Teams im kontrollierten Testbetrieb. Die Anbieterangaben im <OnyxLink href="/impressum">Impressum</OnyxLink> sind noch unvollständig. Die Bezeichnung „AnGaMa“ steht für den öffentlichen Auftritt.</p>
        <p>Du kannst unter anderem Streams planen, den Chat moderieren, Musik steuern, Overlays einrichten, Beiträge vorbereiten und Einnahmen verwalten. Welche Funktionen du nutzen kannst, hängt vom freigeschalteten Paket, deiner Rolle im Workspace und den verbundenen Konten ab.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">2. Konto, Workspace und Zugang</OnyxHeadline>
        <p>Für SMMC benötigst du ein Konto. Bewahre deine Zugangsdaten sicher auf und nutze für Teammitglieder eigene Konten und passende Rollen. Workspace-Owner verwalten Mitglieder, Funktionen und verbundene Konten. Zu viele fehlgeschlagene Anmeldeversuche können den Zugang vorübergehend einschränken. Bei Verdacht auf Missbrauch beende offene Sitzungen und ändere dein Passwort.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">3. Plattformen, Inhalte und Automatisierungen</OnyxHeadline>
        <p>Du entscheidest, welche externen Konten du verbindest. Für verbundene Plattformen gelten zusätzlich deren eigene Regeln. Bei Nutzung der YouTube-Verbindung stimmst du außerdem den <OnyxLink href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube-Nutzungsbedingungen</OnyxLink> zu. Du bist für die Rechte an hochgeladenen Medien, Texten, Chatnachrichten und die von dir eingerichteten Automatisierungen verantwortlich. Prüfe vor dem Aktivieren Ziel, Auslöser und öffentliche Ausgabe. SMMC veröffentlicht Inhalte nur durch eine ausdrücklich ausgelöste Funktion oder eine aktivierte Automatisierung.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">4. Testphase, Änderungen und Verfügbarkeit</OnyxHeadline>
        <p>Während der Testphase können sich Funktionen ändern oder zeitweise ausfallen. Eine bestimmte Verfügbarkeit oder die dauerhafte Bereitstellung einzelner Testfunktionen ist derzeit nicht zugesagt.</p>
        <p>Bei Fragen zu SMMC oder Problemen mit deinem Konto erreichst du den Support unter <OnyxLink target="_self" :href="'mailto:' + contactEmail">{{ contactEmail }}</OnyxLink> oder über das <OnyxLink href="/kontakt?thema=smmc">Supportformular</OnyxLink>.</p>
        <p class="legal-missing">[PRÜFEN: Regeln für Sperren und Änderungen, Haftung sowie späterer Leistungsumfang]</p>
      </section>
      <section>
        <OnyxHeadline is="h2">5. Entgelte und Beendigung</OnyxHeadline>
        <p>Der <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/kuendigen">Kündigungsablauf im Testbetrieb</OnyxLink> erfasst simulierte Kündigungen zur manuellen Prüfung. Eine Eingangsbestätigung ändert keinen Vertrag. Bei den Abrechnungstests entstehen keine echten Zahlungen.</p>
        <p>Du kannst externe Konten unter „Verbindungen“ trennen oder dein <OnyxLink href="/datenloeschung">SMMC-Konto löschen</OnyxLink>. Für spätere kostenpflichtige Angebote stehen Preise, Abrechnung, Laufzeiten, Kündigung, Widerruf und Leistungsgrenzen noch aus.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">6. Datenschutz</OnyxHeadline>
        <p>Informationen zur Verarbeitung personenbezogener Daten stehen unter <OnyxLink href="/datenschutz">Datenschutz</OnyxLink>. Das <OnyxLink href="/impressum">Impressum</OnyxLink> nennt den Anbieter. Weitere Hinweise stehen unter <OnyxLink href="/datenloeschung">Datenlöschung</OnyxLink>.</p>
      </section>
    </template>

    <template v-else>
      <OnyxInfoCard color="info">Du kannst dein SMMC-Konto selbst löschen. Für einzelne Daten oder bei fehlendem Zugang erreichst du uns per E-Mail oder Kontaktformular.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">Konto selbst löschen</OnyxHeadline>
        <p>Öffne in SMMC <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/account">Mein Konto</OnyxLink> und wähle „Löschung prüfen“. Sichere vorher alle Inhalte, die du behalten möchtest. Sobald du mit deinem Passwort und dem Wort „LÖSCHEN“ bestätigst, entfernt SMMC deine Anmeldung, deine Sitzungen und die Inhalte deiner persönlichen Workspaces dauerhaft aus dem aktiven System. Du verlierst sofort den Zugriff. Bei gemeinsam genutzten eigenen Workspaces musst du zuerst die Verantwortung übertragen.</p>
        <p>Falls eine privilegierte Rolle oder eine Verbindung in einem fremden Workspace die Löschung verhindert, kläre die Zuordnung zuerst. Inhalte anderer Workspaces und technische Referenzen können dort erhalten bleiben. Das betrifft auch die getrennte Sicherheitshistorie.</p>
        <p>Die <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/kuendigen">Testkündigung</OnyxLink> ist von der Kontolöschung getrennt. Offene Abrechnungsvorgänge können bis zur Bestätigung des Endes und zum Ablauf anwendbarer Aufbewahrungsfristen technische Referenzen behalten. Das gilt auch für erforderliche Belege.</p>
        <p>Die Kontolöschung entfernt Kontaktanfragen, Testkündigungen, Protokolle und bestehende Sicherungen nicht automatisch. Weitere Angaben dazu findest du im <OnyxLink href="/datenschutz">Datenschutz</OnyxLink>. Bereits veröffentlichte Inhalte und Daten bei externen Diensten können dort fortbestehen.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">Verbindung trennen</OnyxHeadline>
        <p>Öffne in SMMC „Verbindungen“, wähle den Dienst und „Verbindung trennen“. Bereits auf einer externen Plattform veröffentlichte Inhalte bleiben dort bestehen. Du kannst die SMMC-Berechtigung zusätzlich in den Einstellungen der jeweiligen Plattform widerrufen.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">Konto oder weitere Daten löschen lassen</OnyxHeadline>
        <p>Schreibe von der E-Mail-Adresse deines SMMC-Kontos an
          <OnyxLink target="_self" :href="'mailto:' + contactEmail + '?subject=SMMC%20L%C3%B6schanfrage'">{{ contactEmail }}</OnyxLink> oder nutze das <OnyxLink href="/kontakt?thema=loeschung">Formular für Löschanfragen</OnyxLink>.
          Gib an, ob du dein gesamtes Konto oder nur bestimmte Daten löschen lassen möchtest. Sende keine Passwörter, Zugangstoken oder Ausweiskopien.</p>
        <p>Ich prüfe deine Anfrage manuell. Das Absenden der Anfrage löst keine automatische Kontolöschung aus. Du erhältst eine Rückmeldung zur Löschung und zu möglichen Aufbewahrungspflichten.</p>
      </section>
    </template>

    <OnyxLink class="back-link" href="/">Zur Startseite ↗</OnyxLink>
  </article>
</template>

<style scoped>
.legal-page {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: clamp(1.5rem, 3vw, 2.25rem);
  max-width: 50rem;
  padding-block: clamp(2rem, 6vw, 5rem);
  font-family: Arial, Helvetica, sans-serif;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.legal-kicker {
  margin: 0 0 .5rem;
  color: var(--muted, var(--onyx-color-text-icons-neutral-medium, currentColor));
  font-size: .875rem;
  font-weight: 700;
  letter-spacing: .06em;
  text-transform: uppercase;
}
.legal-page h1, .legal-page h2, .legal-page h3 {
  margin: 0;
  font-family: inherit;
  line-height: 1.2;
  hyphens: auto;
  text-wrap: balance;
}
.legal-page h1 { font-size: clamp(1.625rem, 5vw, 3rem); }
.legal-page h2 { font-size: clamp(1.25rem, 3vw, 1.625rem); }
.legal-page h3 { margin-top: 1.5rem; font-size: 1.125rem; }
.legal-page section {
  min-width: 0;
  padding-top: clamp(1.25rem, 3vw, 2rem);
  border-top: 1px solid var(--line, color-mix(in srgb, currentColor 20%, transparent));
}
.legal-page section p { margin: 1rem 0 0; }
.legal-page > p { margin: 0; }
.legal-page code { white-space: normal; font-size: .95em; }
.legal-page :deep(.onyx-link) { font-family: inherit; white-space: normal; overflow-wrap: anywhere; }
.legal-page section :deep(.onyx-link) { display: inline; }
.legal-facts { margin: 1rem 0 0; }
.legal-facts > div {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
  gap: 1rem;
  padding-block: .875rem;
}
.legal-facts > div + div { border-top: 1px solid var(--line, color-mix(in srgb, currentColor 20%, transparent)); }
.legal-facts dt { font-weight: 700; }
.legal-facts dd { margin: 0; }
.legal-missing { color: var(--onyx-color-text-icons-warning-intense); font-weight: 700; }
.legal-video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-block: 1.25rem;
  border-radius: var(--onyx-radius-md, .5rem);
  background: #000;
}
.legal-transcript ol { margin: 0; padding-inline-start: 1.25rem; }
.legal-transcript li + li { margin-top: .75rem; }
.back-link { justify-self: start; padding-block: .5rem; }
@media (max-width: 38rem) {
  .legal-facts > div { grid-template-columns: minmax(0, 1fr); gap: .25rem; }
}
</style>
