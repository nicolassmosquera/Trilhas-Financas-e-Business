"""Find abrupt changes between consecutive frames of a unit's animations.

Contact sheets show chapter ends only; they are blind to the two errors learners notice most:
  type 1 — something pops in at full opacity, vanishes and fades in again (or flashes over another
           label) — typically `self.add`/`painel()`/`add_fixed_in_frame_mobjects` before `FadeIn`;
  type 2 — an object jumps to another position in one frame instead of moving.
Both show up as a spike: one frame-to-frame difference much larger than its neighbours'.

Usage:
  uv run --project ~/manimations python .builder/tools/check_motion.py media/lesson-<id> [anim-id ...]
For each flagged moment it prints `jump: <anim> t=<s>s` and saves a strip (before | at | after,
plus a difference map) to .builder/work/frames/lesson-<id>/motion/<anim>_<t>.png. Read the strips.
Optional diagnostic, not a target: use it to locate a jump someone reported. It also flags correct things
(counter digits, fast thin lines, deliberate emphasis). Never change an animation just to silence it.
"""
import json
import sys
from pathlib import Path

import av
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SCALE = 4            # analyse at 1/4 resolution (480x270 for 1080p)
WIN = 12             # frames on each side for the local baseline
RATIO = 4.0          # spike: changed-pixel count above RATIO x the local median count
PIX = 60             # a pixel "changed abruptly" if its grey level jumped more than this in one frame
MIN_CHANGED = 50     # ... and at least this many such pixels at 480x270 (a fade changes few levels per frame: ~0)


def frames(path):
    c = av.open(str(path))
    s = c.streams.video[0]
    for fr in c.decode(s):
        g = fr.to_ndarray(format="gray")
        yield float(fr.time), g[::SCALE, ::SCALE].astype(np.int16), fr
    c.close()


def analyse(path):
    times, changed, prev = [], [], None
    for t, g, _ in frames(path):
        if prev is not None:
            times.append(t)
            changed.append(int((np.abs(g - prev) > PIX).sum()))
        prev = g
    changed = np.array(changed, dtype=float)
    flags = []
    for i, d in enumerate(changed):
        lo, hi = max(0, i - WIN), min(len(changed), i + WIN + 1)
        nb = np.concatenate([changed[lo:i], changed[i + 1:hi]])
        base = float(np.median(nb)) if len(nb) else 0.0
        if d >= MIN_CHANGED and d > RATIO * max(base, 3.0):
            flags.append((times[i], d, base))
    # merge flags closer than 0.2 s
    merged = []
    for f in flags:
        if merged and f[0] - merged[-1][0] < 0.2:
            if f[1] > merged[-1][1]:
                merged[-1] = f
        else:
            merged.append(f)
    return merged


def strip(path, t, out):
    want = [t - 1 / 30, t, t + 0.25]
    imgs, c = {}, av.open(str(path))
    s = c.streams.video[0]
    c.seek(int(max(t - 1.5, 0) / s.time_base), stream=s)
    for fr in c.decode(s):
        for w in want:
            if w not in imgs and fr.time >= w - 1e-3:
                imgs[w] = fr.to_image()
        if len(imgs) == len(want):
            break
    c.close()
    ims = [imgs[w].resize((480, 270)) for w in want if w in imgs]
    if len(ims) >= 2:
        a = np.asarray(ims[0].convert("L"), dtype=np.int16)
        b = np.asarray(ims[1].convert("L"), dtype=np.int16)
        dm = Image.fromarray(np.clip(np.abs(b - a) * 3, 0, 255).astype(np.uint8)).convert("RGB")
        ims.append(dm)
    W = Image.new("RGB", (480 * len(ims) + 6 * (len(ims) - 1), 270), (90, 90, 90))
    for i, im in enumerate(ims):
        W.paste(im, (i * 486, 0))
    W.save(out)


def main():
    lesson = Path(sys.argv[1])
    if not lesson.is_absolute():
        lesson = ROOT / lesson
    ids = sys.argv[2:]
    spec = json.loads((lesson / "visuals.json").read_text())
    outdir = ROOT / ".builder" / "work" / "frames" / lesson.name / "motion"
    outdir.mkdir(parents=True, exist_ok=True)
    total = 0
    for seg in spec.get("segments", spec.get("animations", [])):
        if ids and seg["id"] not in ids:
            continue
        video = lesson / seg.get("video", seg["id"] + ".mp4")
        if not video.exists():
            continue
        for old in outdir.glob(seg["id"] + "_*.png"):
            old.unlink()
        for t, d, base in analyse(video):
            out = outdir / f"{seg['id']}_{t:06.2f}.png"
            strip(video, t, out)
            print(f"jump: {seg['id']} t={t:.2f}s  changed={d:.0f}px (baseline {base:.0f})  -> {out.relative_to(ROOT)}")
            total += 1
    print(f"{total} abrupt change(s)")


if __name__ == "__main__":
    main()
