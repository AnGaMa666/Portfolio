import { readFile, readdir, stat } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const mode = process.argv[2] ?? "source";
if (!["source", "dist"].includes(mode)) throw new Error("Expected source or dist");

const root = mode === "dist" ? join(projectRoot, "dist") : projectRoot;
const read = (path) => readFile(join(root, path), "utf8");
const expect = (condition, message) => {
  if (!condition) throw new Error(message);
};
const files = ["index.html", "robots.txt", "sitemap.xml", "site.webmanifest", ".htaccess"];
const contentPath = mode === "dist" ? "" : "public/";

for (const file of files) {
  const location = join(root, file.endsWith(".html") ? file : contentPath + file);
  expect((await stat(location)).isFile(), `Missing ${file}`);
}

const contactEndpoint = "https://api.byangama.de/api/v1/public/contact";
const publicFiles = await readdir(join(root, contentPath), { recursive: true });
for (const file of publicFiles) {
  expect(!/\.(?:php\d*|phps|pht|phtml|phar)(?:\.|$)/iu.test(file), `Unexpected PHP file: ${file}`);
}

const home = await read("index.html");
const htaccess = await read(contentPath + ".htaccess");
const robots = await read(contentPath + "robots.txt");
const sitemap = await read(contentPath + "sitemap.xml");

expect(home.includes('<html lang="de-DE">'), "German document language missing");
expect(home.includes('data-site="byangama-portfolio"'), "Portfolio marker missing");
expect(home.includes('https://byangama.de/'), "Canonical URL missing");
expect(home.includes('<div id="app"></div>'), "Vue mount missing");
const firstRewrite = htaccess.split(/\r?\n/u).map((line) => line.trim()).find((line) => /^Rewrite(?:Rule|Cond)\s/iu.test(line));
expect(htaccess.includes("RewriteEngine On") && firstRewrite === "RewriteRule ^kontakt\\.php(?:/.*)?$ - [G,NC,L]",
  "Apache must return 410 for all requests to the retired contact endpoint before redirecting");
expect(htaccess.includes('RewriteRule ^(kontakt|impressum|datenschutz|nutzungsbedingungen|datenloeschung)/?$ index.html [L,NC]'), "Vue route rewrites missing");
expect(htaccess.includes("Content-Security-Policy") && htaccess.includes("Strict-Transport-Security"), "Security headers missing");
expect(htaccess.includes(`connect-src 'self' ${contactEndpoint};`), "Unexpected contact API permissions");
expect(robots.includes("Sitemap: https://byangama.de/sitemap.xml"), "Robots sitemap missing");
expect(sitemap.includes("<loc>https://byangama.de/</loc>"), "Homepage sitemap entry missing");

if (mode === "source") {
  const app = await read("src/App.vue");
  const main = await read("src/main.ts");
  const homeView = await read("src/views/HomeView.vue");
  const theme = await read("src/ThemePicker.vue");
  expect(main.includes("createOnyx(") && main.includes("sit-onyx/style.css"), "Onyx setup missing");
  expect(app.includes("<OnyxNavBar") && theme.includes("<OnyxColorSchemeDialog"), "Onyx navigation or theme selection missing");
  expect(homeView.includes("<OnyxCard") && homeView.includes("<OnyxHeadline"), "Onyx homepage components missing");
  expect(homeView.includes('href="https://elchi.dev/de/"') && homeView.indexOf("https://elchi.dev/de/") < homeView.indexOf("https://lurkguard.com/"), "Sponsor order or URL missing");
  const contactView = await read("src/views/ContactView.vue");
  expect(contactView.includes("<OnyxForm") && contactView.includes("await sendContact(") && app.includes('link="/kontakt"'),
    "Contact page or delivery endpoint missing");
  await import("./test-contact.mjs");
  const legalView = await read("src/views/LegalView.vue");
  const content = await read("src/content.ts");
  expect(content.includes('contactEmail = "angamavt@gmail.com"'), "Incorrect public contact address");
  for (const route of ["kontakt", "impressum", "datenschutz", "nutzungsbedingungen", "datenloeschung"]) {
    expect(app.includes(`href="/${route}"`) && main.includes(`"/${route}": "${route}"`), `Vue route missing: ${route}`);
  }
  expect(homeView.includes("v-for=\"project in projects\"") && homeView.includes("v-for=\"profile in profiles\""), "Vue content lists missing");
  expect(legalView.includes("Noch unvollständig") && legalView.includes("[DEINE ANGABE:") && legalView.includes("[PRÜFEN:"), "Required legal placeholders missing");
  const deletionSection = legalView.split("Konto oder weitere Daten löschen lassen")[1]?.split("</section>")[0];
  expect(legalView.includes('href="https://app.byangama.de/account"') && legalView.includes("Löschung prüfen"),
    "Account deletion link missing");
  expect(deletionSection?.includes("contactEmail + '?subject=SMMC%20L%C3%B6schanfrage'") && deletionSection.includes('href="/kontakt?thema=loeschung"')
    && !deletionSection.includes("legal-missing") && !legalView.includes("Für Konto- und Datenlöschung fehlt"),
    "Deletion request contact missing");
  for (const url of ["https://pokedex.byangama.de/", "https://app.byangama.de/", "https://www.twitch.tv/angama666"]) {
    expect(content.includes(url), `Missing public link ${url}`);
  }
} else {
  const entries = await readdir(join(root, "assets"));
  const bundle = entries.find((file) => /^index-[\w-]+\.js$/u.test(file));
  expect(bundle, "Vite JavaScript bundle missing");
  const script = await read(join("assets", bundle));
  expect(script.includes(contactEndpoint) && !script.includes("/kontakt.php"), "Incorrect contact endpoint in production bundle");
  expect(entries.some((file) => /^index-[\w-]+\.css$/u.test(file)), "Vite CSS bundle missing");
  expect(/\/assets\/index-[\w-]+\.js/u.test(home), "Page does not load the Vue bundle");
  expect((await readdir(root)).filter((file) => file.endsWith(".html")).join() === "index.html", "Unexpected standalone HTML page");
  expect(!(await readdir(root)).some((file) => file.endsWith(".map")), "Source map in public output");
}

console.log(`Portfolio ${mode} validation passed`);
