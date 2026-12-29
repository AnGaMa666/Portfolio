<script setup lang="ts">
import { OnyxButton, OnyxCard, OnyxHeadline, OnyxIcon, OnyxLink, OnyxTag } from "sit-onyx";
import { iconArrowDown, iconArrowSmallUpRight, iconController, iconDashboard } from "@sit-onyx/icons";
import { profiles, projects } from "../content";
</script>

<template>
  <section class="hero wrap" aria-labelledby="titel">
    <div>
      <p class="eyebrow">Streams / Software / Community</p>
      <OnyxHeadline id="titel" is="h1">Hey, ich bin<br /><em>AnGaMa.</em></OnyxHeadline>
    </div>
    <div class="hero-intro">
      <p>Ich streame auf Twitch und baue eigene Software. Hier sind meine Projekte und die Wege, auf denen du mich online findest.</p>
      <OnyxButton label="Zu meinen Projekten" link="#projekte" :icon="iconArrowDown" icon-position="right" />
    </div>
  </section>

  <section id="projekte" class="projects-band" aria-labelledby="projekte-titel">
    <div class="wrap">
      <p class="eyebrow">01 / Projekte</p>
      <OnyxHeadline is="h2" id="projekte-titel">Was gerade online ist.</OnyxHeadline>
      <div class="project-list">
        <OnyxCard v-for="project in projects" :key="project.url" class="project-row"
          :link="{ href: project.url, target: '_self' }">
          <span class="project-symbol" aria-hidden="true">
            <OnyxIcon :icon="project.number === '01' ? iconController : iconDashboard" size="32px" />
          </span>
          <OnyxTag :label="project.category" :color="project.number === '01' ? 'primary' : 'neutral'" />
          <OnyxIcon class="card-arrow" :icon="iconArrowSmallUpRight" aria-hidden="true" />
          <strong>{{ project.name }}</strong>
          <span class="description">{{ project.description }}</span>
        </OnyxCard>
      </div>

      <aside id="lurkguard" aria-labelledby="werbehinweis">
        <OnyxCard class="support-ad">
          <OnyxLink class="studio-logo" href="https://elchi.dev/de/" target="_blank"
            :with-external-icon="false" rel="sponsored noopener noreferrer" title="Zur Website von Elchi Studios">
            <img src="../assets/elchi-studios-logo.png" width="104" height="104" alt="Zur Website von Elchi Studios" />
          </OnyxLink>
          <div class="support-heading">
            <p id="werbehinweis" class="eyebrow">Unterstützungswerbung</p>
            <OnyxHeadline is="h3">Lurkguard <small>von Elchi Studios</small></OnyxHeadline>
            <p class="description">Erkenne Viewbots und Followbots auf deinem Twitch-Kanal.</p>
          </div>
          <OnyxLink class="support-action" href="https://lurkguard.com/" target="_blank"
            :with-external-icon="false" rel="sponsored noopener noreferrer">
            <img src="../assets/lurkguard.svg" width="28" height="28" alt="" />
            Zu Lurkguard
            <OnyxIcon :icon="iconArrowSmallUpRight" aria-hidden="true" />
          </OnyxLink>
        </OnyxCard>
      </aside>
    </div>
  </section>

  <section id="profile" class="profiles wrap" aria-labelledby="profile-titel">
    <p class="eyebrow">02 / Im Netz</p>
    <OnyxHeadline is="h2" id="profile-titel">Anderswo unterwegs.</OnyxHeadline>
    <div class="profile-links">
      <OnyxCard v-for="profile in profiles" :key="profile.url" class="profile"
        :link="{ href: profile.url, target: '_blank' }" rel="me noopener noreferrer">
        <strong>{{ profile.name }}</strong>
        <span class="description">{{ profile.detail }}</span>
        <OnyxIcon class="card-arrow" :icon="iconArrowSmallUpRight" aria-hidden="true" />
      </OnyxCard>
    </div>
  </section>
</template>
