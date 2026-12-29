<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { OnyxColorSchemeDialog, OnyxIconButton } from "sit-onyx";
import { iconMoon, iconSunny } from "@sit-onyx/icons";

type Scheme = "light" | "dark" | "auto";
const key = "portfolio:color-scheme";
const normalize = (value: string | null): Scheme => value === "dark" || value === "light" ? value : "auto";
const preference = ref<Scheme>("auto");
const open = ref(false);
const media = window.matchMedia("(prefers-color-scheme: dark)");
const systemDark = ref(media.matches);
try {
  preference.value = normalize(localStorage.getItem(key));
} catch { /* The system setting works even with storage disabled. */ }

const theme = computed(() => preference.value === "auto"
  ? systemDark.value ? "dark" : "light"
  : preference.value);

function changed(event: MediaQueryListEvent) { systemDark.value = event.matches; }
function sync(event: StorageEvent) {
  if (event.key === key || event.key === null) preference.value = normalize(event.newValue);
}
function choose(scheme: Scheme) {
  preference.value = scheme;
  try {
    if (scheme === "auto") localStorage.removeItem(key);
    else localStorage.setItem(key, scheme);
  } catch { /* Keep the choice for this page. */ }
}

watch(theme, value => {
  document.documentElement.dataset.colorScheme = value;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = value === "dark" ? "#131117" : "#f6f5f8";
}, { immediate: true });

onMounted(() => {
  media.addEventListener("change", changed);
  window.addEventListener("storage", sync);
});
onUnmounted(() => {
  media.removeEventListener("change", changed);
  window.removeEventListener("storage", sync);
});
</script>

<template>
  <OnyxIconButton label="Farbschema wählen" :icon="theme === 'dark' ? iconMoon : iconSunny"
    color="neutral" @click="open = true" />
  <OnyxColorSchemeDialog v-model:open="open" :model-value="preference" @update:model-value="choose" />
</template>
