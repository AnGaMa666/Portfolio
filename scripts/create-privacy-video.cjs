/* One-time asset generator. Requires Playwright, Chromium and ffmpeg with libvpx-vp9. */
const { readFile } = require("node:fs/promises");
const { resolve } = require("node:path");
const { execFileSync } = require("node:child_process");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");

const executablePath = process.env.EDGE_EXECUTABLE || process.env.CHROME_EXECUTABLE;
const output = resolve(__dirname, "../public/privacy-explainer.webm");

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath });
  try {
    const page = await browser.newPage({ colorScheme: "light" });
    await page.addStyleTag({ content: await readFile(resolve(__dirname, "../src/styles.css"), "utf8") });
    const frames = await page.evaluate(() => {
      const slides = [
        ["Datenschutz bei SMMC", "Kurz erklärt · Stand Oktober 2026"],
        ["Dein Konto", "Für den Zugang verarbeitet SMMC E-Mail-Adresse, Benutzernamen, Anzeigenamen, Passwort-Hash und Sitzungsdaten."],
        ["Externe Konten", "Du verbindest Plattformen aktiv. YouTube liefert mit Lesezugriff Kanal- und Live-Daten; SMMC veröffentlicht dort nichts."],
        ["Cookies und Twitch-Chat", "Notwendige Cookies schützen die Anmeldung. Der eingebettete Twitch-Chat lädt erst nach deiner Zustimmung."],
        ["Du entscheidest", "Verbindungen und Cookie-Auswahl kannst du ändern. Vollständige Hinweise und noch offene Angaben stehen auf der Datenschutzseite."],
      ];
      const canvas = document.createElement("canvas");
      canvas.width = 1280;
      canvas.height = 720;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      const color = (token) => {
        document.body.style.color = "var(--onyx-color-" + token + ")";
        return getComputedStyle(document.body).color;
      };
      const palette = {
        page: color("base-background-tinted"),
        surface: color("base-background-blank"),
        ink: color("text-icons-neutral-intense"),
        muted: color("text-icons-neutral-medium"),
        accent: color("text-icons-primary-intense"),
        primary: color("base-primary-600"),
        border: color("component-border-neutral"),
      };
      const wrap = (value, maxWidth) => {
        const lines = [];
        let line = "";
        for (const word of value.split(" ")) {
          const next = line ? `${line} ${word}` : word;
          if (context.measureText(next).width > maxWidth && line) { lines.push(line); line = word; }
          else line = next;
        }
        if (line) lines.push(line);
        return lines;
      };
      return slides.map(([title, body], index) => {
        context.fillStyle = palette.page;
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = palette.accent;
        context.font = "700 30px Arial";
        context.fillText("AnGaMa / SMMC", 72, 86);
        context.fillStyle = palette.muted;
        context.font = "26px Arial";
        context.textAlign = "right";
        context.fillText("Datenschutz · " + (index + 1) + " / " + slides.length, 1208, 86);
        context.textAlign = "left";
        context.fillStyle = palette.surface;
        context.strokeStyle = palette.border;
        context.lineWidth = 2;
        context.beginPath();
        context.roundRect(72, 136, 1136, 358, 16);
        context.fill();
        context.stroke();
        context.fillStyle = palette.ink;
        context.font = "700 56px Arial";
        context.fillText(title, 116, 229);
        context.font = "36px Arial";
        const lines = wrap(body, 1040);
        if (lines.length > 4) throw new Error("Slide text exceeds available height");
        lines.forEach((line, row) => context.fillText(line, 116, 303 + row * 48));
        const width = (1136 - 12 * (slides.length - 1)) / slides.length;
        slides.forEach((_, i) => {
          context.fillStyle = i <= index ? palette.primary : palette.border;
          context.fillRect(72 + i * (width + 12), 530, width, 8);
        });
        return canvas.toDataURL("image/png").split(",")[1];
      });
    });

    // Encode the whole timeline explicitly. Canvas capture can skip static slides
    // and end the WebM early when the browser throttles background rendering.
    execFileSync(process.env.FFMPEG || "ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-y",
      "-f", "image2pipe", "-framerate", "1/4", "-c:v", "png", "-i", "pipe:0",
      "-an", "-vf", "fps=12,format=yuv420p", "-c:v", "libvpx-vp9", "-g", "48",
      "-crf", "18", "-b:v", "0", "-threads", "2", output,
    ], { input: Buffer.concat(frames.map(frame => Buffer.from(frame, "base64"))) });
    console.log("Wrote " + output);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
