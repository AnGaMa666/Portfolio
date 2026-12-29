<script setup lang="ts">
import { OnyxHeadline, OnyxLink, OnyxTag } from "sit-onyx";
</script>

<template>
  <section class="wrap not-found" aria-labelledby="not-found-title">
    <OnyxTag label="404 / Nicht gefunden" color="warning" />
    <OnyxHeadline id="not-found-title" is="h1">Hier ist nichts.</OnyxHeadline>
    <p>Die Adresse stimmt vielleicht nicht mehr. Von der Startseite aus findest du meine Projekte und Profile.</p>
    <OnyxLink class="back-link" href="/">Zur Startseite ↗</OnyxLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: center;
  justify-items: start;
  gap: 1.25rem;
  min-height: 60vh;
  max-width: 50rem;
  padding-block: clamp(2rem, 6vw, 5rem);
  font-family: Arial, Helvetica, sans-serif;
  overflow-wrap: anywhere;
}
.not-found h1 {
  font-family: inherit;
  font-size: clamp(2rem, 6vw, 4rem);
  line-height: 1.1;
  margin: 0;
}
.not-found p { max-width: 36rem; margin: 0; line-height: 1.65; }
.back-link { padding-block: .5rem; font-family: inherit; }
</style>
