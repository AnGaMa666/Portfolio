<script setup lang="ts">
import { ref } from "vue";
import { OnyxAppLayout, OnyxButton, OnyxLink, OnyxNavBar, OnyxNavItem } from "sit-onyx";
import { iconArrowSmallUpRight } from "@sit-onyx/icons";
import ThemePicker from "./ThemePicker.vue";
import ContactView from "./views/ContactView.vue";
import HomeView from "./views/HomeView.vue";
import LegalView from "./views/LegalView.vue";
import NotFoundView from "./views/NotFoundView.vue";
import { twitchUrl, type Page } from "./content";

defineProps<{ page: Page }>();
const year = new Date().getFullYear();
const expanded = ref(false);
</script>

<template>
  <OnyxLink class="skip-link" href="#inhalt">Direkt zum Inhalt</OnyxLink>
  <OnyxAppLayout>
    <template #navBar>
      <OnyxNavBar
        v-model:expanded="expanded"
        app-name="AnGaMa"
        :app-area="{ link: '/', label: 'AnGaMa – Startseite' }"
        :mobile="680"
      >
        <template #appArea>
          <span class="wordmark">AnGaMa<span aria-hidden="true">/</span></span>
        </template>
        <OnyxNavItem label="Projekte" link="/#projekte" @click="expanded = false" />
        <OnyxNavItem label="Profile" link="/#profile" @click="expanded = false" />
        <OnyxNavItem label="Kontakt" link="/kontakt" @click="expanded = false" />
        <OnyxNavItem label="Twitch" :link="{ href: twitchUrl, target: '_blank' }" rel="me noopener noreferrer" />
        <template #globalContextArea>
          <ThemePicker />
        </template>
      </OnyxNavBar>
    </template>

    <main id="inhalt" tabindex="-1">
      <HomeView v-if="page === 'home'" />
      <ContactView v-else-if="page === 'kontakt'" />
      <NotFoundView v-else-if="page === 'not-found'" />
      <LegalView v-else :kind="page" />
    </main>

    <footer class="site-footer">
      <div v-if="page === 'home'" class="wrap footer-top">
        <p>Bis bald <strong>im Stream.</strong></p>
        <OnyxButton label="Zum Twitch-Kanal" :icon="iconArrowSmallUpRight" icon-position="right"
          :link="{ href: twitchUrl, target: '_blank' }" rel="me noopener noreferrer" />
      </div>
      <div class="wrap footer-bottom">
        <span>© {{ year }} AnGaMa</span>
        <nav aria-label="Kontakt und Rechtliches">
          <OnyxLink v-if="page !== 'kontakt'" href="/kontakt">Kontakt</OnyxLink>
          <OnyxLink v-if="page !== 'impressum'" href="/impressum">Impressum</OnyxLink>
          <OnyxLink v-if="page !== 'datenschutz'" href="/datenschutz">Datenschutz</OnyxLink>
          <OnyxLink v-if="page !== 'nutzungsbedingungen'" href="/nutzungsbedingungen">Nutzungsbedingungen</OnyxLink>
          <OnyxLink v-if="page !== 'datenloeschung'" href="/datenloeschung">Datenlöschung</OnyxLink>
          <OnyxLink v-if="page === 'home'" href="#inhalt">Nach oben ↑</OnyxLink>
          <OnyxLink v-else href="/">Startseite</OnyxLink>
        </nav>
      </div>
    </footer>
  </OnyxAppLayout>
</template>
