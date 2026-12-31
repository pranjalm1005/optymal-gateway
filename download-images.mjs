// Run from the "web" folder:  node download-images.mjs
// Photos come from pexels.com (see https://www.pexels.com/license/)
import { writeFile, mkdir } from "node:fs/promises";

const photos = {
  card1: 574077,      // web development: HTML on a laptop
  card2: 12899188,    // mobile apps: colourful code on a laptop
  card3: 17489156,    // cloud: server rack
  card4: 577585,      // AI chatbot: code in a dark room
  business1: 1181467, // automation: developer with monitors
  business2: 106344,  // analytics: tablet
  business3: 7439138, // fintech: working on a laptop
  business4: 7709166, // support: headsets and laptops
  panel1: 3201585,    // hands typing
  panel2: 5496463,    // programmer at work
};

await mkdir("public", { recursive: true });
for (const [name, id] of Object.entries(photos)) {
  const url = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    await writeFile(`public/${name}.jpg`, Buffer.from(await res.arrayBuffer()));
    console.log("saved", name);
  } catch (e) {
    console.log("FAILED", name, id, e.message);
  }
}
