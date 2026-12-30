<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import { OnyxButton, OnyxCard, OnyxForm, OnyxHeadline, OnyxIcon, OnyxInfoCard, OnyxInput, OnyxLink, OnyxSelect, OnyxTextarea } from "sit-onyx";
import { iconMail, iconMailRead, iconSend } from "@sit-onyx/icons";
import { contactEmail } from "../content";
import { hasAttachment, sendContact } from "../contact";

const topics = [
  { value: "allgemein", label: "Allgemeine Anfrage" },
  { value: "smmc", label: "SMMC-Support" },
  { value: "datenschutz", label: "Datenschutz" },
  { value: "loeschung", label: "Datenlöschung" },
];
const requested = new URLSearchParams(location.search).get("thema");
const topic = ref(topics.find(option => option.value === requested)?.value ?? "allgemein");
const email = ref("");
const message = ref("");
const website = ref("");
const pending = ref(false);
const sent = ref(false);
const error = ref("");
const attachmentBlocked = ref(false);
const feedback = ref<HTMLElement>();
const formArea = ref<HTMLElement>();

function guardTransfer(event: ClipboardEvent | DragEvent) {
  if (!hasAttachment("clipboardData" in event ? event.clipboardData : event.dataTransfer)) return;
  event.preventDefault();
  if (event.type !== "dragover") attachmentBlocked.value = true;
}

// A file dropped just outside the card must not replace the page and its draft.
onMounted(() => {
  window.addEventListener("dragover", guardTransfer, true);
  window.addEventListener("drop", guardTransfer, true);
});
onUnmounted(() => {
  window.removeEventListener("dragover", guardTransfer, true);
  window.removeEventListener("drop", guardTransfer, true);
});

async function submit() {
  if (pending.value || sent.value) return;
  attachmentBlocked.value = false;
  error.value = "";
  if (!message.value.trim() || !email.value.trim() || !topic.value) {
    error.value = "Bitte gib deine E-Mail-Adresse, ein Thema und eine Nachricht ein.";
    return;
  }
  pending.value = true;
  try {
    const result = await sendContact({
      email: email.value,
      topic: topic.value,
      message: message.value,
      website: website.value,
    });
    if (result.status === "limited") {
      const minutes = result.retryMinutes;
      const when = minutes === null ? "später" : minutes === 1 ? "in einer Minute" : `in ${minutes} Minuten`;
      error.value = `Zu viele Anfragen. Versuche es ${when} erneut oder schreib mir direkt per E-Mail. Dein Text bleibt hier erhalten.`;
    } else if (result.status === "invalid") {
      error.value = "Bitte prüfe deine E-Mail-Adresse und den Nachrichtentext.";
    } else if (result.status === "accepted") {
      sent.value = true;
      email.value = message.value = "";
    } else {
      error.value = "Das Formular ist gerade nicht verfügbar. Dein Text bleibt hier erhalten. Du kannst mir auch direkt mailen.";
    }
  } catch {
    error.value = "Der Eingang deiner Nachricht konnte nicht bestätigt werden. Dein Text bleibt hier erhalten.";
  } finally {
    pending.value = false;
    await nextTick();
    feedback.value?.focus();
  }
}

async function startOver() {
  sent.value = false;
  attachmentBlocked.value = false;
  topic.value = "allgemein";
  await nextTick();
  formArea.value?.querySelector<HTMLInputElement>("input[type=email]")?.focus();
}
</script>

<template>
  <section class="wrap contact" aria-labelledby="contact-title">
    <header>
      <p class="eyebrow">AnGaMa / Kontakt</p>
      <OnyxHeadline id="contact-title" is="h1">Schreib <em>mir.</em></OnyxHeadline>
      <p class="intro">Eine Frage zum Stream, zu SMMC oder zum Datenschutz? Hier erreichst du mich direkt.</p>
      <OnyxLink class="address" :href="'mailto:' + contactEmail" target="_self" :with-external-icon="false">
        <OnyxIcon :icon="iconMail" aria-hidden="true" size="24px" />{{ contactEmail }}
      </OnyxLink>
    </header>

    <div ref="formArea" @paste.capture="guardTransfer" @input.capture="attachmentBlocked = false">
      <OnyxCard class="sheet">
        <div v-if="sent" ref="feedback" class="confirmation" tabindex="-1" role="status">
          <OnyxIcon :icon="iconMailRead" aria-hidden="true" size="48px" />
          <OnyxHeadline is="h2">Danke für deine Nachricht!</OnyxHeadline>
          <p>Deine Nachricht ist in meinem SMMC-Posteingang angekommen.</p>
          <OnyxButton label="Neue Nachricht" mode="outline" @click="startOver" />
        </div>
        <OnyxForm v-else class="fields" :disabled="pending" @submit.prevent="submit">
          <OnyxInput v-model="email" label="Deine E-Mail-Adresse" type="email" name="email" autocomplete="email"
            placeholder="du@beispiel.de" required :maxlength="{ max: 254, strict: true }" />
          <OnyxSelect v-model="topic" label="Thema" list-label="Thema auswählen" :options="topics" required hide-clear-icon />
          <OnyxTextarea v-model="message" label="Nachricht" name="message" required :rows="6"
            :maxlength="{ max: 3000, strict: true }" placeholder="Worum geht es?" />
          <div v-if="attachmentBlocked" role="alert">
            <OnyxInfoCard color="warning">Dateien und Bilder lassen sich hier nicht anhängen. Dein Text bleibt erhalten.</OnyxInfoCard>
          </div>
          <p v-else class="detail">Nur Text, keine Anhänge.</p>
          <input v-model="website" type="text" name="website" hidden autocomplete="off" tabindex="-1" aria-hidden="true" />
          <p v-if="topic === 'loeschung'" class="detail">Nutze die E-Mail-Adresse deines SMMC-Kontos.
            Eine Nachricht löst keine automatische Löschung aus.
            <OnyxLink href="/datenloeschung" target="_blank" rel="noopener noreferrer">Anleitung zur Datenlöschung</OnyxLink>
          </p>
          <p class="detail">Standardmäßig sind fünf Anfragen pro IP-Adresse in 60 Minuten möglich.
            Ab der fünften gilt eine Stunde Pause.</p>
          <p class="detail">SMMC speichert deine Nachricht und deine Antwortadresse verschlüsselt in meinem Posteingang.
            Bitte sende keine Passwörter oder Zugangsdaten.
            <OnyxLink href="/datenschutz#kontakt" target="_blank" rel="noopener noreferrer">Datenschutzhinweise</OnyxLink>
          </p>
          <div v-if="error" ref="feedback" tabindex="-1" role="alert">
            <OnyxInfoCard color="danger">{{ error }}</OnyxInfoCard>
          </div>
          <OnyxButton class="send" type="submit" :label="pending ? 'Wird gesendet …' : 'Nachricht senden'"
            :loading="pending" :disabled="pending" :icon="iconSend" icon-position="right" />
        </OnyxForm>
      </OnyxCard>
    </div>
  </section>
</template>

<style scoped>
.contact {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
  align-items: start;
  gap: clamp(2rem, 6vw, 6rem);
  max-width: 68rem;
  padding-block: clamp(2.5rem, 7vw, 6.5rem);
}
.contact h1 { font-size: clamp(3rem, 6vw, 5.25rem); letter-spacing: -.065em; line-height: 1.02; margin: 0; }
.contact em { font-style: normal; color: var(--accent); }
.intro { max-width: 34ch; font-size: 1.125rem; line-height: 1.6; margin-block: 1.25rem; }
.address { display: inline-flex; gap: .5rem; align-items: center; overflow-wrap: anywhere; }
.sheet { padding: clamp(1.125rem, 3vw, 2rem); width: 100%; }
.fields, .confirmation { display: grid; width: 100%; min-width: 0; gap: 1.25rem; grid-template-columns: minmax(0, 1fr); }
.detail { color: var(--muted); line-height: 1.55; font-size: .94rem; overflow-wrap: anywhere; }
.send, .confirmation { justify-self: start; }
.confirmation { justify-items: start; }
.confirmation > .onyx-icon { color: var(--accent); }
@media (max-width: 48rem) {
  .contact { grid-template-columns: minmax(0, 1fr); max-width: 36rem; gap: 1.5rem; padding-block: 2rem; }
  .intro { font-size: 1rem; margin-block: .875rem; }
  .send { width: 100%; justify-content: center; }
}
</style>
