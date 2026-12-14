// Lock Tilo entry (Node 22, standard library only, no network).
// Writes one reusable AI-video formula to entry.txt in the output
// folder. The text is fixed, so every grader run is byte-identical,
// and it stays inside the 1,000-character gate (newline included).
// Steps map 1:1 to the brief: sheet/anchors, shot template, continuity,
// sound/lip-sync, QC/export, troubleshooting.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const lines = [
  'LOCK TILO (swap anchors)',
  '1 SHEET front/¾/side/back,6 expressions,4 poses. Paste anchors verbatim:"Tilo,9,4-heads,round face,copper bob/teal streak,3 right-cheek freckles,mustard coat,red scarf,brass key,flat2D ink outline." No redesign.',
  '2 SHOT [anchors]+[action/emotion]+[camera]+[place/light]+[style];NEG extra fingers,new hair/outfit,text,morph. 3–5s/shot.',
  '3 LOCK seed4217;sheet ref wt.8;LoRA/adapter .75 if avail.;lock wardrobe/props/bg;log seed/ref/props. Last frame=next first;same eyeline/direction;cut on action.',
  '4 SOUND 1 voice ID,bright child,pitch+0,speed1,same EQ;dialogue first ≤8 words/3s,.3s gaps;lip-sync to audio,front/¾ close-up,offset≤80ms. -14LUFS dialogue,-24 music,-30 ambience;SFX on action frame.',
  '5 QC 720p→edit→2×upscale;24→48fps pans only;deflicker/denoise;check first/mid/last vs sheet 50%,reject missing anchor. Export 1080×1920/24fps,H.264 16Mbps,AAC320.',
  '6 FIX drift:↑ref/LoRA,↓motion;outfit:anchors first;flicker:deflicker,lock light;lips:retime/cutaway;bg:reuse plate.',
];
const text = lines.join('\n') + '\n';

if (text.length > 1000) {
  console.error(`entry.txt is ${text.length} chars, over the 1000 cap`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, 'entry.txt');
writeFileSync(entryPath, text, 'utf8');

const written = readFileSync(entryPath, 'utf8');
if (written !== text) {
  console.error('entry.txt does not match the intended formula');
  process.exit(1);
}
console.log(`wrote ${entryPath} (${text.length} chars incl. newline)`);
