"""Contact sheets of a lesson's animations, for the visual check (build time only).

    uv run --project ~/manimations python .builder/tools/check_frames.py media/lesson-5

For each animation, one PNG in .builder/work/frames/<lesson>/<animation>.png with:
- the last frame of every chapter (what the learner sees when they stop there);
- every named region, at its instant, with its box drawn in orange.
Look at each sheet (Read the PNG): text cut off at the edges, overlapping
labels, curves hidden behind fills, a black first frame, a region box that
misses its object. None of these shows up in any other check.

Each frame's label sits in a strip above the frame (never over it), and a frame
whose content touches the outer 1.8% band (~0.25 manim units) — or the right 6% (mini-map) or the
bottom-right corner (replay button) — gets a red border and a printed warning.
"""

import json
import math
import sys
from pathlib import Path

import av
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent.parent
lesson = Path(sys.argv[1]).resolve()
out_dir = ROOT / ".builder" / "work" / "frames" / lesson.name
out_dir.mkdir(parents=True, exist_ok=True)
spec = json.loads((lesson / "visuals.json").read_text())
W, H = 640, 360
LABEL = 22


def frames_at(video: Path, times):
    wanted = sorted(set(times))
    got, last, i = {}, None, 0
    with av.open(str(video)) as c:
        for fr in c.decode(video=0):
            last = fr
            while i < len(wanted) and fr.time >= wanted[i]:
                got[wanted[i]] = fr.to_image()
                i += 1
            if i >= len(wanted):
                break
    for t in wanted[i:]:
        got[t] = last.to_image()
    return got


def touches_edges(img, band=0.018, thresh=60):
    """Which safety bands of the full frame have visible content."""
    g = img.convert("L")
    w, h = g.size
    bx, by = int(w * band), int(h * band)
    zones = {
        "top": (0, 0, w, by), "bottom": (0, h - by, int(w * 0.94), h), "left": (0, 0, bx, h),
        "right (mini-map)": (int(w * 0.94), 0, w, h),
    }
    return [name for name, box in zones.items() if g.crop(box).getextrema()[1] > thresh]


for seg in spec["segments"]:
    if "duration" not in seg:
        print(f"{seg['id']}: not rendered yet")
        continue
    chapters = seg["chapters"]
    shots = [(f"{seg['id']} · first frame", 0.0, None)]
    for i, c in enumerate(chapters):
        end = chapters[i + 1]["t"] if i + 1 < len(chapters) else seg["duration"]
        shots.append((f"end of chapter '{c['id']}'", max(0.0, end - 0.25), None))
    for name, r in (seg.get("regions") or {}).items():
        shots.append((f"region '{name}'", r["t"] + 0.05, r))

    images = frames_at(lesson / seg["video"], [t for _, t, _ in shots])
    cols = 2
    cell = H + LABEL
    sheet = Image.new("RGB", (cols * W, math.ceil(len(shots) / cols) * cell), "black")
    for k, (label, t, r) in enumerate(shots):
        full = images[t]
        edges = touches_edges(full)
        im = full.resize((W, H))
        d = ImageDraw.Draw(im)
        if r:
            d.rectangle([r["x"] * W, r["y"] * H, (r["x"] + r["w"]) * W, (r["y"] + r["h"]) * H], outline=(245, 160, 60), width=3)
        d.rectangle([0, 0, W - 1, H - 1], outline=(220, 40, 40) if edges else (70, 70, 70), width=3 if edges else 1)
        x0, y0 = (k % cols) * W, (k // cols) * cell
        sheet.paste(im, (x0, y0 + LABEL))
        ds = ImageDraw.Draw(sheet)
        note = f"   EDGE: {', '.join(edges)}" if edges else ""
        ds.text((x0 + 8, y0 + 5), f"{label}  ·  t={t:.2f}s{note}", fill=(255, 120, 120) if edges else (255, 255, 255))
        if edges:
            print(f"warning: {seg['id']} {label} t={t:.2f}s touches {', '.join(edges)}")
    path = out_dir / f"{seg['id']}.png"
    sheet.save(path)
    print(path)
