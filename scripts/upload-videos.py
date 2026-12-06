#!/usr/bin/env python3
"""Uploads rendered videos to Cloudflare R2 and adds them to src/content/videos.ts.

Usage: python3 scripts/upload-videos.py <concept-id> [...]
Credentials come from ~/.secrets/r2.env (never from the repo).
"""
import os, re, subprocess, sys
import boto3

env = dict(l.strip().split('=', 1) for l in open(os.path.expanduser('~/.secrets/r2.env')) if '=' in l)
s3 = boto3.client('s3', endpoint_url=env['R2_ENDPOINT'], aws_access_key_id=env['R2_ACCESS_KEY_ID'], aws_secret_access_key=env['R2_SECRET_ACCESS_KEY'], region_name='auto')
ts = 'src/content/videos.ts'
src = open(ts).read()
for cid in sys.argv[1:]:
    f = f'video/out/{cid}.mp4'
    secs = round(float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f])))
    s3.upload_file(f, env['R2_BUCKET'], f'videos/{cid}.mp4', ExtraArgs={'ContentType': 'video/mp4', 'CacheControl': 'public, max-age=86400'})
    code = subprocess.run(['curl', '-s', '-o', '/dev/null', '-r', '0-1023', '-w', '%{http_code}', f"{env['R2_PUBLIC']}/videos/{cid}.mp4"], capture_output=True, text=True).stdout
    line = f"  '{cid}': {secs},"
    if f"'{cid}':" in src:
        src = re.sub(rf"  '{re.escape(cid)}': \d+,", line, src)
    else:
        src = src.replace('\n};', f'\n{line}\n}};', 1)
    print(f'{cid}: {secs}s uploaded, public link {code}')
open(ts, 'w').write(src)
