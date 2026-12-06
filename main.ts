// Best AI Video Formula for Animation — lock character, sound and quality.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final formula: exact tools/settings, Milo block pasted verbatim per scene.
const entry = [
  "CHARACTER LOCK: sheet first (front/side/expressions), Midjourney/Flux; hero ref + seed 4217. Block verbatim every scene, never re-described: 'Milo, small orange tabby, big green eyes, blue knitted scarf, Pixar-style 3D'.",
  "TEMPLATE: [block]+[action]+[place/light]+'soft warm light, slow push-in, no text' --seed 4217 --ar 9:16 --cref [hero] --cw 80.",
  "CHAIN: Flux keyframes -> Kling image-to-video 5s/scene, motion 4/10, camera locked -> ElevenLabs -> CapCut 1080x1920, 24fps.",
  "SOUND LOCK: one Milo voice ID (warm meow, stability 0.7), same rain -18dB, same piano motif, duck -6dB under meow; stems reused.",
  "S1: [block] walks alone in gentle rain, lantern unlit, blue-grey street.",
  "S2: [block] lantern glows warm gold, rain turns to sparkles, gold rim on scarf.",
  "S3: [block] shares light with friends under one big umbrella.",
  "CONSISTENCY: each scene's end-frame = next scene's start ref; same seed/sheet/voice/stems. Scarf or eyes drift? Regenerate, never patch.",
].join("\n");

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

console.log(entry);
console.log(`characters: ${entry.length}`);
