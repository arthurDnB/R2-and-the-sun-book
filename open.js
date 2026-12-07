"use strict";
(async function openBook() {
  const token = location.hash.slice(1);
  if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return;
  const message = document.getElementById("message");
  const progress = document.getElementById("bar");
  const count = 11;
  try {
    message.textContent = "Opening your book…";
    progress.max = count;
    progress.value = 0;
    progress.hidden = false;
    const secret = Uint8Array.from(atob(token.replace(/-/g, "+").replace(/_/g, "/") + "="), c => c.charCodeAt(0));
    const key = await crypto.subtle.importKey("raw", secret, "AES-GCM", false, ["decrypt"]);
    const parts = [];
    async function readPart(i) {
      const response = await fetch(i + ".bin", {referrerPolicy: "no-referrer"});
      if (!response.ok) throw Error("download");
      const bytes = new Uint8Array(await response.arrayBuffer());
      const aad = new TextEncoder().encode("book-" + i);
      parts[i] = await crypto.subtle.decrypt({name:"AES-GCM", iv:bytes.subarray(0,12), additionalData:aad}, key, bytes.subarray(12));
      progress.value++;
    }
    await readPart(0);
    for (let i=1; i<count; i+=2) {
      const group=[readPart(i)];
      if(i+1<count) group.push(readPart(i+1));
      await Promise.all(group);
    }
    const stream = new Blob(parts).stream().pipeThrough(new DecompressionStream("gzip"));
    parts.length = 0;
    const page = await new Response(stream, {headers:{"Content-Type":"text/html;charset=utf-8"}}).blob();
    const frame = document.createElement("iframe");
    frame.title = "Arthur e o Sol";
    frame.allow = "autoplay; fullscreen";
    frame.allowFullscreen = true;
    frame.src = URL.createObjectURL(page);
    document.body.replaceChildren(frame);
    document.title = "Arthur e o Sol";
  } catch {
    progress.hidden = true;
    message.textContent = "The book could not open. Check your connection and reopen the full link in Chrome.";
  }
})();
