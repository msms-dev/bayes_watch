"""Renders a concept video.
Usage:
  python3 video/engine/render.py <id> stills 2 14 34 50      # PNG frames at those seconds -> /tmp/stills/<id>-<t>.png
  python3 video/engine/render.py <id> video                  # full MP4 -> video/out/<id>.mp4
Draws every frame in Chromium, encodes one file per beat, joins them, then adds the narration.
"""
import asyncio, base64, json, os, subprocess, sys
from pathlib import Path
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parents[2]
FPS = 30
ENC = ['-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-r', str(FPS)]

async def open_page(p, cid):
    b = await p.chromium.launch()
    pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
    await pg.goto((ROOT / 'video/engine/page.html').as_uri())
    timing = json.loads((ROOT / f'video/audio/{cid}.words.json').read_text())
    await pg.evaluate('d => loadTiming(d)', timing)
    await pg.add_script_tag(path=str(ROOT / f'video/scenes/{cid}.js'))
    await pg.evaluate('document.fonts.ready.then(() => Promise.all(["Plex","PlexSemi","Mono","MonoBold"].map(f => document.fonts.load(`40px ${f}`))))')
    return b, pg, timing

async def frame(pg, t, fmt='jpeg'):
    q = "'image/jpeg', 0.92" if fmt == 'jpeg' else "'image/png'"
    url = await pg.evaluate(f't => {{ renderFrame(t); return document.getElementById("c").toDataURL({q}); }}', t)
    return base64.b64decode(url.split(',', 1)[1])

async def render_range(p, cid, a, b, out):
    br, pg, _ = await open_page(p, cid)
    tmp = str(out) + '.part.mp4'
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-', *ENC, tmp], stdin=subprocess.PIPE)
    n0, n1 = round(a * FPS), round(b * FPS)
    for n in range(n0, n1):
        ff.stdin.write(await frame(pg, n / FPS))
    ff.stdin.close(); code = ff.wait(); await br.close()
    if code != 0: raise SystemExit(f'ffmpeg failed for {out}')
    os.replace(tmp, out)

async def main():
    cid, mode, *rest = sys.argv[1:]
    async with async_playwright() as p:
        if mode == 'stills':
            br, pg, _ = await open_page(p, cid)
            os.makedirs('/tmp/stills', exist_ok=True)
            for t in rest:
                Path(f'/tmp/stills/{cid}-{t}.png').write_bytes(await frame(pg, float(t), 'png'))
            errs = await pg.evaluate('window.__errors || []')
            await br.close(); print('stills done', errs); return
        br, pg, timing = await open_page(p, cid)
        total = await pg.evaluate('totalDuration()'); await br.close()
        cuts = [b['start'] for b in timing['beats']][1:]
        bounds = [0, *cuts, total]
        work = ROOT / f'video/out/{cid}'; work.mkdir(parents=True, exist_ok=True)
        parts = [work / f'part{i:02d}.mp4' for i in range(len(bounds) - 1)]
        # Two workers at a time.
        sem = asyncio.Semaphore(2)
        async def job(i):
            async with sem:
                await render_range(p, cid, bounds[i], bounds[i + 1], parts[i]); print('part', i, 'done', flush=True)
        await asyncio.gather(*(job(i) for i in range(len(parts))))
        (work / 'list.txt').write_text(''.join(f"file '{x.name}'\n" for x in parts))
        silent = work / 'silent.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(work / 'list.txt'), '-c', 'copy', str(silent)], check=True)
        out = ROOT / f'video/out/{cid}.mp4'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(silent), '-i', str(ROOT / f'video/audio/{cid}.mp3'),
                        '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-af', 'apad', '-shortest', '-movflags', '+faststart', str(out) + '.part.mp4'], check=True)
        os.replace(str(out) + '.part.mp4', out)
        print('video done', out)

asyncio.run(main())
