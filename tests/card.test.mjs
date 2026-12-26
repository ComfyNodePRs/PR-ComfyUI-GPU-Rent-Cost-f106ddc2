// node tests/card.test.mjs
import assert from "node:assert";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../web/card.js", import.meta.url), "utf8");
const { cardFromName } = await import("data:text/javascript," + encodeURIComponent(source));

const names = {
  "cuda:0 NVIDIA GeForce RTX 5090 : cudaMallocAsync": "RTX 5090",
  "cuda:0 NVIDIA GeForce RTX 4090 : native": "RTX 4090",
  "cuda:0 NVIDIA GeForce RTX 3090 : cudaMallocAsync": "RTX 3090",
  "cuda:0 NVIDIA RTX PRO 6000 Blackwell Workstation Edition : native": "RTX PRO 6000",
  "cuda:0 NVIDIA RTX PRO 6000 Blackwell Server Edition : native": "RTX PRO 6000",
  "cuda:0 NVIDIA RTX A5000 : native": "A5000",
  "cuda:0 NVIDIA A40 : native": "A40",
  "cuda:0 NVIDIA L40S : native": "L40S",
  "cuda:0 NVIDIA A100-SXM4-80GB : native": "A100 80GB",
  "cuda:0 NVIDIA A100 80GB PCIe : native": "A100 80GB",
  "cuda:0 NVIDIA H100 80GB HBM3 : native": "H100 SXM",
  // Named after a card we timed, and not that card.
  "cuda:0 NVIDIA GeForce RTX 4090 Laptop GPU : native": null,
  "cuda:0 NVIDIA GeForce RTX 5090 Laptop GPU : native": null,
  "cuda:0 NVIDIA GeForce RTX 4090 D : native": null,
  "cuda:0 NVIDIA GeForce RTX 3090 Ti : native": null,
  "cuda:0 NVIDIA RTX PRO 6000 Blackwell Max-Q Workstation Edition : native": null,
  "cuda:0 NVIDIA A100-SXM4-40GB : native": null,
  "cuda:0 NVIDIA H100 PCIe : native": null,
  "cuda:0 NVIDIA RTX 5000 Ada Generation : native": null,
  "cuda:0 NVIDIA RTX A4000 : native": null,
  "cuda:0 NVIDIA GeForce RTX 4080 SUPER : native": null,
  "cuda:0 AMD Radeon RX 7900 XTX : native": null,
  "mps": null,
  "cpu": null,
};
for (const [name, card] of Object.entries(names)) assert.strictEqual(cardFromName(name), card, name);
console.log(`${Object.keys(names).length} card names read as expected`);
