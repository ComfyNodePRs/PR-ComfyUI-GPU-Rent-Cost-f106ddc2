// Which of the cards we timed this machine has, from the name its driver gives, or null.
// A laptop, "D", "Ti" or low-power version runs at another speed, so none of those counts as the card it is named after.
const OTHER_VERSION = /laptop|mobile|max-q|\bti\b|\b\d0[789]0\s?d\b|super/i;

const CARDS = [
  ["RTX 5090", /\brtx 5090\b/i],
  ["RTX 4090", /\brtx 4090\b/i],
  ["RTX 3090", /\brtx 3090\b/i],
  ["RTX PRO 6000", /\brtx pro 6000\b/i],
  ["A5000", /\brtx a5000\b/i],
  ["A40", /\bnvidia a40\b/i],
  ["L40S", /\bl40s\b/i],
  ["A100 80GB", /\ba100\b.*\b80gb\b/i],
  ["H100 SXM", /\bh100\b.*\bhbm3\b/i],
];

export function cardFromName(name) {
  const text = String(name || "").replace(/[-_]/g, " ");
  if (OTHER_VERSION.test(String(name || "")) || OTHER_VERSION.test(text)) return null;
  const hit = CARDS.find(([, pattern]) => pattern.test(text));
  return hit ? hit[0] : null;
}
