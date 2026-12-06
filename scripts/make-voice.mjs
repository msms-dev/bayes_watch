// Generates narration and word timings for a video script.
// Usage: ELEVENLABS_API_KEY=... node scripts/make-voice.mjs <concept-id> [more ids...]
// Reads video/scripts/<id>.md and writes video/audio/<id>.mp3 and video/audio/<id>.words.json.
//
// Each beat is recorded separately, with the neighbouring beats passed as context so the
// delivery flows, then the beats are joined with real silence. (Pause tags and speed changes
// inside one long request caused small repeats and skips.)
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, existsSync, copyFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const VOICE_ID = 'UgBBYS2sOqTuMpoF3BR0'; // Mark – Natural Conversations
const MODEL_ID = 'eleven_multilingual_v2';
const GAP = 0.5; // seconds of silence between beats
const SETTINGS = { stability: 0.75, similarity_boost: 0.8, style: 0, use_speaker_boost: true, speed: 1.0 };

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

const duration = (file) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString());

async function speak(text, previous_text, next_text) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: SETTINGS, previous_text, next_text }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  return res.json();
}

/** Groups aligned characters into words with start and end times. */
function wordsOf(alignment, offset) {
  const { characters: chars, character_start_times_seconds: t0, character_end_times_seconds: t1 } = alignment;
  const words = [];
  let cur = null;
  chars.forEach((ch, i) => {
    if (/\s/.test(ch)) { if (cur) words.push(cur), (cur = null); return; }
    if (!cur) cur = { text: '', start: +(t0[i] + offset).toFixed(3), end: 0 };
    cur.text += ch;
    cur.end = +(t1[i] + offset).toFixed(3);
  });
  if (cur) words.push(cur);
  return words;
}

async function make(id) {
  const beats = readBeats(id);
  const dir = mkdtempSync(join(tmpdir(), 'voice-'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=mono', '-t', String(GAP), join(dir, 'gap.wav')]);
  const words = [], beatTimes = [], list = [];
  let offset = 0, chars = 0;
  // Reuse unchanged beats from the previous recording (same words), so only edited beats cost credits.
  const norm = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  let prevRec = null;
  if (existsSync(`video/audio/${id}.words.json`) && existsSync(`video/audio/${id}.mp3`)) {
    const o = JSON.parse(readFileSync(`video/audio/${id}.words.json`, 'utf8'));
    prevRec = o.beats.map((b, j) => { const end = j + 1 < o.beats.length ? o.beats[j + 1].start - GAP : o.duration; const ws = o.words.filter((w) => w.start >= b.start - 0.01 && w.start < end); return { start: b.start, end, words: ws, text: norm(ws.map((w) => w.text).join(' ')) }; });
    copyFileSync(`video/audio/${id}.mp3`, join(dir, 'old.mp3'));
  }
  for (let i = 0; i < beats.length; i++) {
    const old = prevRec?.find((r) => r.text === norm(beats[i].say));
    if (old) {
      const wav = join(dir, `b${i}.wav`);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', join(dir, 'old.mp3'), '-ss', String(old.start), '-to', String(old.end), '-ac', '1', '-ar', '44100', wav]);
      beatTimes.push({ title: beats[i].title, start: +offset.toFixed(3) });
      words.push(...old.words.map((w) => ({ text: w.text, start: +(w.start - old.start + offset).toFixed(3), end: +(w.end - old.start + offset).toFixed(3) })));
      list.push(`file '${wav}'`);
      offset += duration(wav);
      if (i < beats.length - 1) { list.push(`file '${join(dir, 'gap.wav')}'`); offset += GAP; }
      console.log(`  beat ${i + 1}: reused`);
      continue;
    }
    const prev = beats.slice(0, i).map((b) => b.say).join(' ').slice(-600);
    const next = beats[i + 1]?.say ?? '';
    const data = await speak(beats[i].say, prev, next);
    const mp3 = join(dir, `b${i}.mp3`), wav = join(dir, `b${i}.wav`);
    writeFileSync(mp3, Buffer.from(data.audio_base64, 'base64'));
    // Trim the silence before the first word and after the last one.
    const al = data.alignment, starts = al.character_start_times_seconds, ends = al.character_end_times_seconds;
    const from = Math.max(0, starts[0] - 0.05), to = ends[ends.length - 1] + 0.25;
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', mp3, '-ss', String(from), '-to', String(to), '-ac', '1', '-ar', '44100', '-af', 'afade=t=out:st=' + (to - from - 0.08).toFixed(3) + ':d=0.08', wav]);
    beatTimes.push({ title: beats[i].title, start: +offset.toFixed(3) });
    words.push(...wordsOf(al, offset - from));
    list.push(`file '${wav}'`);
    offset += duration(wav);
    if (i < beats.length - 1) { list.push(`file '${join(dir, 'gap.wav')}'`); offset += GAP; }
    chars += beats[i].say.length;
  }
  writeFileSync(join(dir, 'list.txt'), list.join('\n'));
  mkdirSync('video/audio', { recursive: true });
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', join(dir, 'list.txt'), '-ac', '1', '-ar', '44100', '-b:a', '160k', `video/audio/${id}.mp3`]);
  const total = duration(`video/audio/${id}.mp3`);
  writeFileSync(`video/audio/${id}.words.json`, JSON.stringify({ voice: VOICE_ID, model: MODEL_ID, duration: total, beats: beatTimes, words }, null, 1));
  console.log(`${id}: ${total.toFixed(1)} s, ${words.length} words, ${chars} characters`);
}

for (const id of process.argv.slice(2)) await make(id);
