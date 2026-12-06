// Generates narration and word timings for a video script.
// Usage: ELEVENLABS_API_KEY=... node scripts/make-voice.mjs <concept-id> [more ids...]
// Reads video/scripts/<id>.md and writes video/audio/<id>.mp3 and video/audio/<id>.words.json.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const VOICE_ID = '1SM7GgM6IMuvQlz2BwM3'; // Mark – Casual, Relaxed and Light
const MODEL_ID = 'eleven_multilingual_v2';
const PAUSE = ' <break time="0.4s" /> ';

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('Set ELEVENLABS_API_KEY first.');

/** Splits a script into beats: [{ title, say }]. */
function readBeats(id) {
  const md = readFileSync(`video/scripts/${id}.md`, 'utf8');
  const beats = [];
  for (const block of md.split(/^## /m).slice(1)) {
    const title = block.split('\n')[0].trim();
    const say = (block.match(/^SAY:(.*)$/m)?.[1] ?? '').trim();
    if (say) beats.push({ title, say });
  }
  return beats;
}

async function make(id) {
  const beats = readBeats(id);
  // Join beats with a short pause, remembering where each beat starts in the text.
  let text = '';
  const starts = [];
  beats.forEach((b, i) => {
    if (i) text += PAUSE;
    starts.push(text.length);
    text += b.say;
  });

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: MODEL_ID,
      voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 1.07 },
    }),
  });
  if (!res.ok) throw new Error(`${id}: ${res.status} ${await res.text()}`);
  const data = await res.json();
  const { characters: chars, character_start_times_seconds: t0, character_end_times_seconds: t1 } = data.alignment;

  // Group characters into words with start and end times, skipping the pause tags.
  const words = [];
  let cur = null;
  let inTag = false;
  chars.forEach((ch, i) => {
    if (ch === '<') inTag = true;
    const skip = inTag;
    if (ch === '>') inTag = false;
    if (skip || /\s/.test(ch)) {
      if (cur) words.push(cur), (cur = null);
      return;
    }
    if (!cur) cur = { text: '', start: t0[i], end: t1[i], at: i };
    cur.text += ch;
    cur.end = t1[i];
  });
  if (cur) words.push(cur);

  const beatTimes = beats.map((b, i) => ({
    title: b.title,
    start: words.find((w) => w.at >= starts[i])?.start ?? 0,
  }));
  mkdirSync('video/audio', { recursive: true });
  writeFileSync(`video/audio/${id}.mp3`, Buffer.from(data.audio_base64, 'base64'));
  const duration = words.at(-1)?.end ?? 0;
  writeFileSync(
    `video/audio/${id}.words.json`,
    JSON.stringify({ voice: VOICE_ID, model: MODEL_ID, duration, beats: beatTimes, words: words.map(({ at, ...w }) => w) }, null, 1),
  );
  console.log(`${id}: ${duration.toFixed(1)} s, ${words.length} words, ${text.length} characters`);
}

for (const id of process.argv.slice(2)) await make(id);
