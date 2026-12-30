import assert from "node:assert/strict";
import { hasAttachment, sendContact } from "../src/contact.ts";

function transfer(values = {}, items = [], files = []) {
  return { types: Object.keys(values), items, files, getData: type => values[type] ?? "" };
}

assert.equal(hasAttachment(null), false);
assert.equal(hasAttachment(transfer({ "text/plain": "Hallo!" })), false);
assert.equal(hasAttachment(transfer({ "text/plain": "Hallo!", "text/html": "<b>Hallo!</b>" })), false);
assert.equal(hasAttachment(transfer({ "text/plain": "Grüße", "text/rtf": "{\\rtf1 Gruesse}" })), false);
assert.equal(hasAttachment(transfer({ Files: "" })), true);
assert.equal(hasAttachment(transfer({}, [], [new File(["Inhalt"], "notiz.txt")])), true);
assert.equal(hasAttachment(transfer({ "text/plain": "Dateiname" }, [{ kind: "file", type: "application/pdf" }])), true);
assert.equal(hasAttachment(transfer({ "image/png": "" })), true);
assert.equal(hasAttachment(transfer({ "text/html": '<img src="bild.png">' })), true);
assert.equal(hasAttachment(transfer({
  "text/html": '<img src="bild.png">', "text/uri-list": "bild.png", "text/plain": "bild.png",
})), true);

const originalFetch = globalThis.fetch;
const input = {
  email: "  reply+test@example.org  ",
  topic: "smmc",
  message: "  Frage zum Stream\nGrüße!  ",
  website: "",
};
const expected = { ...input, email: input.email.trim(), message: input.message.trim() };

try {
  let response;
  globalThis.fetch = async (target, options) => {
    assert.equal(target, "https://api.byangama.de/api/v1/public/contact");
    assert.equal(options.method, "POST");
    assert.equal(options.credentials, "omit");
    assert.equal(options.redirect, "error");
    assert.deepEqual(options.headers, { "Content-Type": "application/json" });
    assert.deepEqual(JSON.parse(options.body), expected);
    assert(options.signal instanceof AbortSignal);
    if (response instanceof Error) throw response;
    return response;
  };

  for (const [reply, result] of [
    [Response.json({ accepted: true }), "accepted"],
    [Response.json({ accepted: false }), "unavailable"],
    [Response.json({ accepted: "true" }), "unavailable"],
    [new Response('{"accepted":true}', { headers: { "Content-Type": "text/html" } }), "unavailable"],
    [Response.json({ accepted: false }, { status: 422 }), "invalid"],
    [Response.json({ accepted: true }, { status: 503 }), "unavailable"],
  ]) {
    response = reply;
    assert.deepEqual(await sendContact(input), { status: result });
  }

  for (const [seconds, retryMinutes] of [
    ["3600", 60], ["900", 15], ["61", 2], ["1", 1], [undefined, null], ["0", null], ["later", null],
  ]) {
    const headers = seconds === undefined ? {} : { "Retry-After": seconds };
    response = Response.json({ accepted: false }, { status: 429, headers });
    assert.deepEqual(await sendContact(input), { status: "limited", retryMinutes });
  }

  response = new TypeError("Connection unavailable");
  await assert.rejects(sendContact(input), response);
  response = new Response("{", { headers: { "Content-Type": "application/json" } });
  await assert.rejects(sendContact(input), SyntaxError);
  console.log("Portfolio contact request and response checks passed (offline)");
} finally {
  globalThis.fetch = originalFetch;
}
