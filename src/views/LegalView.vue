<script setup lang="ts">
import { computed } from "vue";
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
      <OnyxInfoCard color="warning">Noch unvollständig: Die markierten Anbieterangaben müssen vor einer öffentlichen App-Freigabe ergänzt werden.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">Anbieterkennzeichnung</OnyxHeadline>
        <p>Für byangama.de und das Social Media Management Center (SMMC) unter app.byangama.de.</p>
        <dl class="legal-facts">
          <div><dt>Name des Anbieters</dt><dd class="legal-missing">[DEINE ANGABE: gesetzlicher Name oder Firma]</dd></div>
          <div><dt>Ladungsfähige Anschrift</dt><dd class="legal-missing">[DEINE ANGABE: zulässige Anschrift des Impressumsservices mit vollständigem Namen und Zustellweg]</dd></div>
          <div><dt>Kontakt</dt><dd class="legal-missing">[DEINE ANGABE: öffentlich erreichbare E-Mail-Adresse und weiterer unmittelbarer Kommunikationsweg]</dd></div>
          <div><dt>Weitere Angaben, soweit zutreffend</dt><dd class="legal-missing">[PRÜFEN: Rechtsform, Vertretungsberechtigte, Register und Registernummer, Umsatzsteuer-ID oder Wirtschafts-ID, zuständige Aufsicht]</dd></div>
          <div><dt>Redaktionell verantwortlich, soweit erforderlich</dt><dd class="legal-missing">[PRÜFEN: Verantwortlicher für journalistisch-redaktionelle Inhalte nach § 18 Abs. 2 MStV]</dd></div>
        </dl>
      </section>
      <p>Ein Impressumsservice kann eine geeignete Zustellanschrift bereitstellen. Ob seine konkreten Angaben die gesetzlichen Anforderungen erfüllen, muss vor der Veröffentlichung geprüft werden.</p>
    </template>

    <template v-else-if="kind === 'datenschutz'">
      <OnyxInfoCard color="warning">Noch unvollständig: Die markierten Angaben zu Verantwortlichem, Dienstleistern, Drittstaaten und Fristen müssen vor einer öffentlichen App-Freigabe geprüft und ergänzt werden.</OnyxInfoCard>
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
        <OnyxHeadline is="h2">1. Verantwortlicher und Geltungsbereich</OnyxHeadline>
        <p>Diese Informationen gelten für byangama.de, app.byangama.de und die zugehörige SMMC-API. Verantwortlich ist <strong class="legal-missing">[DEINE ANGABE: Name/Firma aus dem Impressum]</strong>. Kontakt: <strong class="legal-missing">[DEINE ANGABE: Datenschutz-E-Mail oder Postanschrift]</strong>. Die vollständige Anbieterkennzeichnung steht im <OnyxLink href="/impressum">Impressum</OnyxLink>.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">2. Technischer Betrieb und Seitenaufrufe</OnyxHeadline>
        <p>Beim Abruf der Seiten und der API werden Verbindungsdaten wie IP-Adresse, Zeitpunkt, angeforderte Adresse und technische Browserdaten verarbeitet, um Seiten auszuliefern, Fehler zu erkennen und Angriffe abzuwehren. Portfolio und Web-App liegen auf STRATO-Webspace; API und Datenbank laufen auf einem Server. Das Portfolio lädt nach aktuellem Stand keine externen Schriften, Analyse- oder Werbeskripte. Externe Profilseiten werden erst beim Anklicken aufgerufen.</p>
        <p>Als Rechtsgrundlage für die technisch erforderliche Auslieferung und Sicherheit kommt Art. 6 Abs. 1 lit. f DSGVO in Betracht. <span class="legal-missing">[PRÜFEN: konkreter Serverbetreiber, Auftragsverarbeitungsvertrag, Log-Inhalte und Löschfrist]</span></p>
      </section>
      <section>
        <OnyxHeadline is="h2">3. SMMC-Konto und Workspace</OnyxHeadline>
        <p>Bei Registrierung und Anmeldung verarbeitet SMMC E-Mail-Adresse, Benutzername, Anzeigename, Passwort-Hash, Bestätigungsstatus und Sitzungsdaten. Für die Zusammenarbeit werden Workspace-Zugehörigkeit, Rollen, Einladungen und vom Team angelegte Einstellungen verarbeitet. E-Mail-Bestätigung, Passwort-Reset und Einladungen werden über einen konfigurierten SMTP-Dienst versendet. Diese Verarbeitung dient der Bereitstellung des angeforderten Kontos und der sicheren Zusammenarbeit (Art. 6 Abs. 1 lit. b und f DSGVO, soweit jeweils einschlägig).</p>
        <p>Eine Sitzung läuft standardmäßig spätestens nach sieben Tagen ab; die Serverkonfiguration kann diesen Wert ändern. Bestätigungslinks gelten standardmäßig 24 Stunden, Passwort-Reset-Links 15 Minuten. <span class="legal-missing">[PRÜFEN: tatsächliche Produktivwerte, Fristen für Konten, Einladungen, Sicherheitsprotokolle und Sicherungen]</span></p>
      </section>
      <section>
        <OnyxHeadline is="h2">4. Verbundene Plattformen und Inhalte</OnyxHeadline>
        <p>Wenn du Twitch, Spotify, Instagram, TikTok oder YouTube aktiv verbindest, verarbeitet SMMC die für die gewählte Funktion nötigen Profilangaben, Berechtigungen und Zugangstoken. Eine Verbindung kann in SMMC unter „Verbindungen“ getrennt werden. Chat-Befehle, Musiksteuerung, Beiträge, Overlays und Automatisierungen verarbeiten die von dir eingegebenen Inhalte und benötigte Ereignisdaten. Veröffentlichungen und Nachrichten werden nur durch eine ausgelöste Funktion oder eine von dir aktivierte Automatisierung an die Zielplattform übermittelt.</p>
        <p>Öffnest du als Workspace-Inhaber die Follower- oder Entfollowerliste, gleicht SMMC die Follower des verbundenen Twitch-Kanals mit deiner Freigabe regelmäßig ab. Nur Workspace-Inhaber mit Zugriff auf diese Funktion sehen die Listen. SMMC ruft Login und Anzeigename für die Anzeige jeweils aktuell bei Twitch ab. Der Zwischenspeicher für aktuelle Follower und noch ungeklärte Abgänge enthält pro Beobachtung für höchstens 24 Stunden die Twitch-ID, den von Twitch gemeldeten Beginn des Follows und die Prüfzeitpunkte.</p>
        <p>Bestätigte Abgänge speichert SMMC pro Kanal ohne festes Ablaufdatum. Dazu gehören die Twitch-ID, der Beginn des Follows, sofern bekannt, sowie die Zeitpunkte des Vergleichs und der Bestätigung. Auch bei Vergleichen mit früheren Listen speichert SMMC nur belegte Zeitangaben. Daraus berechnet SMMC für berechtigte Inhaber den Zeitraum, in dem das Konto entfolgt ist, und die mögliche Follow-Dauer. Twitch teilt den genauen Zeitpunkt des Entfolgens nicht mit. Beim nächsten erfolgreichen Abgleich entfernt SMMC einen Eintrag, wenn das Konto wieder folgt oder Twitch das Profil nicht mehr zurückgibt. Ein Wechsel zu einem kleineren Paket pausiert den Abgleich, sobald das Paket die Listen nicht mehr umfasst. Trennst du den Kanal, wechselst du zu einem anderen Twitch-Konto oder widerrufst du die erforderliche Freigabe, löscht SMMC die zugehörigen Einträge, sobald es die Änderung erkennt.</p>
        <p>Bei YouTube fragt SMMC nur Lesezugriff an. Nach dem Verbinden speichert SMMC Kanal-ID, Kanalname, Verbindungszeit und verschlüsselte OAuth-Zugangstoken im Workspace. Kanalstatistik, Live-Status und bis zu 20 zuletzt verfügbare Super-Chat- oder Super-Sticker-Ereignisse aus den letzten 30 Tagen werden beim Aufruf abgerufen. Die Anwendung übernimmt daraus Betrag, Währung, Zeitpunkt und Ereigniskennung, aber keinen Nachrichtentext oder Zuschauernamen; diese Live-Daten werden nicht als eigene Einnahmenbuchung gespeichert. Die Angaben stammen aus <OnyxLink href="https://developers.google.com/youtube/v3" target="_blank" rel="noopener noreferrer">YouTube API Services</OnyxLink>. Ergänzend gelten die <OnyxLink href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzhinweise von Google</OnyxLink>.</p>
        <p>Für verbundene Dienste gelten zusätzlich deren Datenschutzhinweise. SMMC übermittelt an Meta oder TikTok keine allgemeinen Workspace- oder Einnahmendaten allein durch das Verbinden eines Kontos. Einen YouTube-Zugriff kannst du in SMMC unter „Verbindungen“ trennen oder in den <OnyxLink href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">Google-Kontoeinstellungen</OnyxLink> widerrufen. Beim Trennen fordert SMMC die Token-Sperrung bei Google an und entfernt danach die gespeicherte Verbindung. Auf YouTube veröffentlichte Daten werden dadurch nicht gelöscht. <span class="legal-missing">[PRÜFEN: konkrete Plattformempfänger, OAuth-Berechtigungen, Speicherdauer von Tokens, Protokollen, Medien und Ereignissen sowie Löschung nach externem Widerruf]</span></p>
      </section>
      <section>
        <OnyxHeadline is="h2">5. Einnahmen und Steuerunterlagen</OnyxHeadline>
        <p>Im Einnahmenbereich können Herkunft, Betrag, Zweck, Buchungsdaten und importierte Plattformdaten gespeichert werden. Die von dir hochgeladene Twitch-Auszahlungsdatei wird für den Import verarbeitet; die Anwendung speichert ihren SHA-256-Fingerabdruck zur Erkennung doppelter Importe. Die Daten dienen deiner eigenen Übersicht und dem von dir gewünschten Export. SMMC erstellt keine verbindliche steuerliche Bewertung. <span class="legal-missing">[PRÜFEN: Aufbewahrungsfristen, Export- und Löschverfahren sowie steuerrechtliche Pflichten]</span></p>
      </section>
      <section>
        <OnyxHeadline is="h2">6. Cookies, lokaler Speicher und externe Einbettungen</OnyxHeadline>
        <p>Wenn du im Portfolio Hell oder Dunkel auswählst, speichert dein Browser diese Einstellung lokal unter <code>portfolio:color-scheme</code>. Mit der Systemeinstellung entfernst du die gespeicherte Auswahl.</p>
        <p>Für Anmeldung und Schutz vor unerwünschten Änderungen verwendet SMMC die technisch notwendigen Cookies <code>smm_session</code> und <code>XSRF-TOKEN</code>. Sie sind auf HTTPS beschränkt; das Sitzungscookie ist nur serverseitig lesbar. Die Auswahl für optionale Inhalte wird unter <code>smmc.cookie-consent.v1</code> höchstens 180 Tage im Browser gespeichert. Lokale Entwürfe und Workspace-Einstellungen können beim Verwenden der entsprechenden Funktionen im Browser liegen. Wenn du OBS über den Browser verbindest, speichert dieser unter <code>smmc.obs-browser-ack.[Workspace-ID]</code> nur die Kennung und den Bearbeitungsstand des letzten OBS-Auftrags, damit er nach einem Neuladen nicht doppelt ausgeführt wird. Der Kopplungsschlüssel und das lokale OBS-Passwort werden dabei nicht gespeichert.</p>
        <p>Der eingebettete Twitch-Chat wird erst nach deiner Zustimmung und dem Öffnen geladen. Dann baut dein Browser eine Verbindung zu Twitch auf, das eigene Daten speichern kann. Die Zustimmung lässt sich über „Cookie-Einstellungen“ ändern. SMMC setzt nach aktuellem Stand keine Analyse- oder Marketing-Cookies ein. Technisch notwendige Speicherungen richten sich nach § 25 Abs. 2 TDDDG; für die optionale Einbettung wird eine Einwilligung eingeholt.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">7. Empfänger, Drittstaaten und Speicherdauer</OnyxHeadline>
        <p>Hosting- und E-Mail-Dienstleister erhalten Daten, soweit dies für den Betrieb nötig ist. Verbundene Plattformen erhalten nur Daten für die von dir genutzte Funktion. Bei Plattformen außerhalb des Europäischen Wirtschaftsraums kann eine Übermittlung in Drittstaaten stattfinden. Personenbezogene Daten werden nur so lange gespeichert, wie es für die jeweilige Funktion, Sicherheit, Nachweise oder gesetzliche Pflichten erforderlich ist.</p>
        <p class="legal-missing">[DEINE ANGABE/PRÜFEN: vollständige Dienstleisterliste mit Sitz, konkrete Drittland-Übermittlungen und Garantien, Löschfristen je Datenkategorie sowie Backup-Fristen]</p>
      </section>
      <section>
        <OnyxHeadline is="h2">8. Deine Rechte</OnyxHeadline>
        <p>Du kannst je nach Fall Auskunft, Berichtigung, Löschung, Einschränkung, Datenübertragbarkeit oder Widerspruch verlangen. Eine Einwilligung kannst du jederzeit für die Zukunft widerrufen. Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren. Anfragen richtest du an <strong class="legal-missing">[DEINE ANGABE: erreichbare Datenschutz-Kontaktadresse]</strong>. Hinweise zu SMMC-Verbindungen und Löschanfragen stehen unter <OnyxLink href="/datenloeschung">Datenlöschung</OnyxLink>.</p>
      </section>
    </template>

    <template v-else-if="kind === 'nutzungsbedingungen'">
      <OnyxInfoCard color="warning">Zur Freigabe vorbereitet. Anbieter, Kontakt, Leistungsumfang und etwaige Bezahlbedingungen müssen vor Verwendung als endgültige Nutzungsbedingungen geprüft werden.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">1. Anbieter und Dienst</OnyxHeadline>
        <p>Vertragspartner ist <strong class="legal-missing">[DEINE ANGABE: Anbieter aus dem Impressum]</strong>. SMMC ist eine Webplattform für Creator und Teams zur Verwaltung von Stream-, Chat-, Musik-, Overlay- und Beitragsfunktionen. Es befindet sich derzeit in einer kontrollierten Testphase. Verfügbare Funktionen hängen von Workspace-Rolle und aktivierten Verbindungen ab.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">2. Konto, Workspace und Zugang</OnyxHeadline>
        <p>Für SMMC benötigst du ein Konto. Bewahre deine Zugangsdaten sicher auf und nutze für Teammitglieder eigene Konten und passende Rollen. Workspace-Owner verwalten Mitglieder, Funktionen und verbundene Konten. Bei Verdacht auf missbräuchlichen Zugriff solltest du deine Sitzungen beenden und den Anbieter kontaktieren.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">3. Plattformen, Inhalte und Automatisierungen</OnyxHeadline>
        <p>Du entscheidest, welche externen Konten du verbindest. Für Twitch, Spotify, Instagram und TikTok gelten zusätzlich deren eigene Regeln. Bei Nutzung der YouTube-Verbindung stimmst du außerdem den <OnyxLink href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube-Nutzungsbedingungen</OnyxLink> zu. Du bist für die Rechte an hochgeladenen Medien, Texten, Chatnachrichten und die von dir eingerichteten Automatisierungen verantwortlich. Prüfe vor dem Aktivieren Ziel, Auslöser und öffentliche Ausgabe. SMMC veröffentlicht Inhalte nur durch eine ausdrücklich ausgelöste Funktion oder eine aktivierte Automatisierung.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">4. Testphase, Änderungen und Verfügbarkeit</OnyxHeadline>
        <p>Funktionen können während der Testphase angepasst oder zeitweise unterbrochen werden. Eine bestimmte Verfügbarkeit oder dauerhafte Bereitstellung einzelner Testfunktionen ist derzeit nicht zugesagt. <span class="legal-missing">[PRÜFEN: späterer Leistungsumfang, Supportweg, Sperrung bei Missbrauch, Änderungen und Haftungsregeln]</span></p>
      </section>
      <section>
        <OnyxHeadline is="h2">5. Entgelte und Beendigung</OnyxHeadline>
        <p>Derzeit werden auf dieser Seite keine kostenpflichtigen Tarife angeboten. Vor Einführung eines Abos müssen Preis, Abrechnung, Laufzeit, Kündigung, Widerruf und tarifliche Grenzen gesondert beschrieben werden. Externe Verbindungen kannst du im Bereich „Verbindungen“ trennen. Du kannst einen <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/kuendigen">Vertrag kündigen</OnyxLink> oder dein <OnyxLink href="/datenloeschung">Konto löschen</OnyxLink>.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">6. Datenschutz</OnyxHeadline>
        <p>Informationen zur Verarbeitung personenbezogener Daten stehen unter <OnyxLink href="/datenschutz">Datenschutz</OnyxLink>. Das <OnyxLink href="/impressum">Impressum</OnyxLink> nennt den Anbieter. Weitere Hinweise stehen unter <OnyxLink href="/datenloeschung">Datenlöschung</OnyxLink>.</p>
      </section>
    </template>

    <template v-else>
      <OnyxInfoCard color="info">Du kannst dein SMMC-Konto selbst löschen. Für einzelne Daten oder bei fehlendem Zugang erreichst du uns per E-Mail.</OnyxInfoCard>
      <section>
        <OnyxHeadline is="h2">Konto selbst löschen</OnyxHeadline>
        <p>Öffne in SMMC <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/account">Mein Konto</OnyxLink> und wähle „Löschung prüfen“. Sichere vorher alle Inhalte, die du behalten möchtest. Sobald du mit deinem Passwort und dem Wort „LÖSCHEN“ bestätigst, entfernt SMMC deine Anmeldung, deine Sitzungen und die Inhalte deiner persönlichen Workspaces dauerhaft aus dem aktiven System. Du verlierst sofort den Zugriff. Bei gemeinsam genutzten eigenen Workspaces musst du zuerst die Verantwortung übertragen.</p>
        <p>SMMC beauftragt die Kündigung laufender Abos zum Vertragsende. Ein Jahresabo läuft bis zum Ende der vereinbarten Laufzeit weiter, auch bei monatlicher Zahlung. Wenn du SMMC bis dahin nutzen möchtest, kannst du <OnyxLink target="_self" :with-external-icon="false" href="https://app.byangama.de/kuendigen">nur den Vertrag kündigen</OnyxLink>.</p>
        <p>Die für die Abrechnung benötigten Daten werden nach dem bestätigten Aboende automatisch gelöscht. Für aufbewahrungspflichtige Belege gilt die jeweilige Frist. Sicherungskopien laufen getrennt aus. Daten bei Zahlungsdiensten und bereits veröffentlichte Inhalte auf anderen Plattformen werden durch die Kontolöschung nicht automatisch entfernt.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">Verbindung trennen</OnyxHeadline>
        <p>Öffne in SMMC „Verbindungen“, wähle den Dienst und „Verbindung trennen“. Bereits auf einer externen Plattform veröffentlichte Inhalte bleiben dort bestehen. Du kannst die SMMC-Berechtigung zusätzlich in den Einstellungen der jeweiligen Plattform widerrufen.</p>
      </section>
      <section>
        <OnyxHeadline is="h2">Konto oder weitere Daten löschen lassen</OnyxHeadline>
        <p>Schreibe von der E-Mail-Adresse deines SMMC-Kontos an
          <OnyxLink target="_self" href="mailto:angamavt@gmail.com?subject=SMMC%20L%C3%B6schanfrage">angamavt@gmail.com</OnyxLink>.
          Gib an, ob du dein gesamtes Konto oder nur bestimmte Daten löschen lassen möchtest. Sende keine Passwörter, Zugangstoken oder Ausweiskopien.</p>
        <p>Deine Anfrage wird manuell geprüft. Der Versand der E-Mail löscht dein Konto noch nicht. Du erhältst eine Rückmeldung zur Löschung und zu möglichen Aufbewahrungspflichten.</p>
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
.legal-page h1, .legal-page h2 {
  margin: 0;
  font-family: inherit;
  line-height: 1.2;
  hyphens: auto;
  text-wrap: balance;
}
.legal-page h1 { font-size: clamp(1.625rem, 5vw, 3rem); }
.legal-page h2 { font-size: clamp(1.25rem, 3vw, 1.625rem); }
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
