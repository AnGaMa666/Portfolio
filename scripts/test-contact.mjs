// Run with Node 24 and PHP 8+. The built-in mail() is disabled and replaced
// before loading the handler. No test can deliver mail to an external server.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtemp, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as pause } from "node:timers/promises";

const mock = `<?php
if (function_exists('mail') || PHP_VERSION_ID < 80000) {
    http_response_code(500);
    exit;
}
if (!function_exists('mail')) {
    function mail($to, $subject, $body, $headers) {
        $text = base64_decode($body, true);
        if ($text === false || str_contains($text, 'simulate outage')) return false;
        file_put_contents(__DIR__ . '/mailbox', json_encode(compact('to','subject','text','headers')) . "\\n", FILE_APPEND);
        return true;
    }
}
require getenv('HANDLER_PATH');
`;

const dir = await mkdtemp(join(tmpdir(), "portfolio-contact-"));
const socket = createServer().listen(0, "127.0.0.1");
await once(socket, "listening");
const address = "127.0.0.1:" + socket.address().port;
await new Promise(resolve => socket.close(resolve));
await writeFile(join(dir, "router.php"), mock);
const php = spawn(process.env.PHP_BINARY || "php", [
  "-n", "-d", "disable_functions=mail", "-d", "sys_temp_dir=" + dir, "-S", address, "router.php",
], {
  env: { ...process.env, HANDLER_PATH: fileURLToPath(new URL("../public/kontakt.php", import.meta.url)) },
  windowsHide: true, cwd: dir, stdio: "ignore",
});
const stopped = once(php, "close").catch(() => {});
const url = "http://" + address + "/kontakt.php";
const example = { email: "reply+test@example.org", topic: "smmc", message: "Frage zum Stream\nGrüße!", website: "" };
const headers = { origin: "https://byangama.de", "Content-Type": "application/json" };
async function verify(status, overrides = {}, options = {}) {
  const response = await fetch(url, { method: "POST", headers, body: JSON.stringify({ ...example, ...overrides }), ...options });
  assert.equal(response.status, status);
  assert.deepEqual(await response.json(), { accepted: status === 200 });
  assert.equal(response.headers.get("cache-control"), "no-store");
  if (status === 429) assert.equal(response.headers.get("retry-after"), "900");
}

try {
  let ready;
  for (let i = 0; i < 80 && !ready; i++) {
    await pause(50);
    ready = await fetch(url).catch(() => undefined);
  }
  assert.equal(ready?.status, 405, "Check PHP 8+ and PHP_BINARY");
  await verify(403, {}, { headers: { ...headers, origin: "https://example.org" } });
  await verify(415, {}, { headers: { ...headers, "Content-Type": "text/plain" } });
  await verify(413, { message: "x".repeat(20001) });
  await verify(400, {}, { body: "{" });
  await verify(400, { to: "other@example.org" });
  await verify(400, { topic: [] });
  await verify(422, { website: "spam" });
  await verify(422, { topic: "other" });
  await verify(422, { email: "bad" });
  await verify(422, { email: "visitor@example.org\r\nBcc: other@example.org" });
  await verify(422, { message: "  \n " });
  await verify(422, { message: "ü".repeat(3001) });
  await verify(503, { message: "simulate outage" });
  await verify(200);
  await verify(200, { topic: "datenschutz", message: "💡".repeat(1500) });
  await verify(429);
  const window = (await readdir(dir)).find(name => name.startsWith("portfolio-contact-"));
  const file = join(dir, window, "window.json");
  const raw = await readFile(file, "utf8");
  for (const secret of [example.email, "127.0.0.1", "Frage zum Stream"]) assert(!raw.includes(secret));
  const state = JSON.parse(raw);
  assert.equal(state.entries.length, 3);
  for (const entry of state.entries) entry[0] -= 901;
  await writeFile(file, JSON.stringify(state));
  await verify(200, { topic: "loeschung" });
  await verify(200, { topic: "allgemein" });
  const letters = (await readFile(join(dir, "mailbox"), "utf8")).trim().split("\n").map(line => JSON.parse(line));
  assert.equal(letters.length, 4);
  for (const letter of letters) {
    assert.equal(letter.to, "angamavt@gmail.com");
    assert.equal(letter.headers["From"], "AnGaMa <kontaktformular@byangama.de>");
    assert.equal(letter.headers["Reply-To"], example.email);
    assert.equal(letter.headers["Content-Type"], "text/plain; charset=UTF-8");
  }
  assert(letters[0].text.endsWith(example.message));
  assert(letters[1].text.endsWith("💡".repeat(1500)));
  assert.deepEqual(letters.map(m => m.subject.split("] ")[1]), ["SMMC-Support", "Datenschutz", "Datenloeschung", "Allgemein"]);
  console.log("Contact delivery, validation, throttling and time window passed (local mailbox).");
} finally {
  php.kill();
  await stopped;
  await rm(dir, { recursive: true, force: true, maxRetries: 3 });
}
