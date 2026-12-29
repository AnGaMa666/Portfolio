import { createApp } from "vue";
import { createOnyx } from "sit-onyx";
import deDE from "sit-onyx/locales/de-DE.json";
import "sit-onyx/style.css";
import App from "./App.vue";
import type { Page } from "./content";
import "./styles.css";

const root = document.querySelector<HTMLElement>("#app");
if (!root) throw new Error("Portfolio mount point is missing");

const pages: Record<string, Page> = {
  "/": "home",
  "/kontakt": "kontakt",
  "/impressum": "impressum",
  "/datenschutz": "datenschutz",
  "/nutzungsbedingungen": "nutzungsbedingungen",
  "/datenloeschung": "datenloeschung",
};
const path = (window.location.pathname.replace(/\/+$/u, "") || "/").toLowerCase();
const page = pages[path] ?? "not-found";

if (page !== "home") {
  const titles: Record<Exclude<Page, "home">, string> = {
    kontakt: "Kontakt",
    impressum: "Impressum",
    datenschutz: "Datenschutz",
    nutzungsbedingungen: "Nutzungsbedingungen",
    datenloeschung: "Datenlöschung",
    "not-found": "Seite nicht gefunden",
  };
  document.title = `${titles[page]} — AnGaMa`;
  document.querySelector('meta[name="robots"]')?.setAttribute("content", "noindex, follow");
  document.querySelector('link[rel="canonical"]')?.setAttribute("href", `https://byangama.de${path}`);
}

const app = createApp(App, { page });
app.use(createOnyx({ i18n: { locale: "de-DE", messages: { "de-DE": deDE } } }));
app.mount(root);
