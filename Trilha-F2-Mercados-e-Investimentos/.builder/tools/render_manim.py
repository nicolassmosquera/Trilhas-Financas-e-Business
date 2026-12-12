"""Render a lesson's animations and complete its visuals.json (build time only).

    uv run --project ~/manimations python .builder/tools/render_manim.py media/lesson-5 [animation-id ...]

For each animation (or only those named):
1. runs manim at 1080p30 with --save_sections (each next_section = a chapter);
2. re-encodes the mp4 to H.264 with a keyframe every 10 frames, so scrolling
   can seek back and forth without stutter;
3. writes into visuals.json each chapter's start `t`, the `duration` and the
   named `regions` (LessonScene.region) the tutor can spotlight.
Then (re)writes the lesson page, index.html. Run check_frames.py afterwards.
"""

import json
import os
import subprocess
import sys
import tempfile
from fractions import Fraction
from pathlib import Path

import av

try:
    import fcntl  # Unix; on Windows parallel renders of one lesson just aren't locked
except ImportError:
    fcntl = None

TOOLS = Path(__file__).resolve().parent
ROOT = TOOLS.parent.parent
lesson = Path(sys.argv[1]).resolve()
only = set(sys.argv[2:])
spec_path = lesson / "visuals.json"
spec = json.loads(spec_path.read_text())

PAGE = """<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="../lib/aula.css">
</head>
<body>
<script src="../lib/aula.js"></script>
</body>
</html>
"""


def reencode(src: Path, dst: Path):
    inp = av.open(str(src))
    vin = inp.streams.video[0]
    fps = Fraction(vin.average_rate.numerator, vin.average_rate.denominator)
    out = av.open(str(dst), "w", options={"movflags": "faststart"})
    vout = out.add_stream("libx264", rate=fps)
    vout.width, vout.height, vout.pix_fmt = vin.width, vin.height, "yuv420p"
    vout.options = {"g": "10", "crf": "22", "preset": "medium"}
    for i, frame in enumerate(inp.decode(vin)):
        frame.pts, frame.time_base = i, 1 / fps
        for pkt in vout.encode(frame):
            out.mux(pkt)
    for pkt in vout.encode():
        out.mux(pkt)
    out.close()
    inp.close()


built = {}
for seg in spec["segments"]:
    if only and seg["id"] not in only:
        continue
    with tempfile.TemporaryDirectory() as tmp:
        regions_json = Path(tmp) / "regions.json"
        env = dict(os.environ, REGIONS_JSON=str(regions_json),
                   PYTHONPATH=os.pathsep.join([str(TOOLS), str(ROOT / ".builder" / "style"), str(lesson / "src")]))
        subprocess.run(
            [sys.executable, "-m", "manim", "-r", "1920,1080", "--fps", "30", "--save_sections",
             "--progress_bar", "none", "--verbosity", "WARNING",
             "--media_dir", tmp, str(lesson / seg["source"]), seg["scene"]],
            check=True, env=env,
        )
        sections_json = next(Path(tmp).glob(f"videos/*/*/sections/{seg['scene']}.json"))
        sections = json.loads(sections_json.read_text())
        reencode(sections_json.parent.parent / f"{seg['scene']}.mp4", lesson / seg["video"])
        regions = json.loads(regions_json.read_text()) if regions_json.exists() else {}

    start, times = 0.0, {}
    for s in sections:
        times[s["name"]] = round(start, 2)
        start += float(s["duration"])
    labels = {c["id"]: c.get("label", c["id"]) for c in seg.get("chapters", [])}
    missing = set(labels) - set(times)
    if missing:
        sys.exit(f"{seg['id']}: chapters with no matching next_section: {sorted(missing)}")
    seg["chapters"] = [{"id": name, "label": labels.get(name, name), "t": t} for name, t in times.items()]
    seg["duration"] = round(start, 2)
    seg["regions"] = regions
    built[seg["id"]] = {k: seg[k] for k in ("chapters", "duration", "regions")}

    size = (lesson / seg["video"]).stat().st_size // 1024
    print(f"{seg['id']}: {size} KB, {seg['duration']} s, regions: {', '.join(regions) or '-'}")
    for c in seg["chapters"]:
        print(f"  {c['t']:6.2f}s  {c['id']}")

# Several renders of one lesson may run in parallel: re-read the spec under a
# lock and write back only the build fields of the animations rendered here,
# so neither another run's results nor edits made meanwhile are lost.
with open(lesson / ".visuals.lock", "w") as lock:
    if fcntl:
        fcntl.flock(lock, fcntl.LOCK_EX)
    spec = json.loads(spec_path.read_text())
    for seg in spec["segments"]:
        if seg["id"] in built:
            seg.update(built[seg["id"]])
    spec_path.write_text(json.dumps(spec, ensure_ascii=False, indent=2) + "\n")

lang = "pt"
try:
    lang = json.loads((ROOT / "course" / "course.json").read_text()).get("authoring_language") or lang
except (OSError, ValueError):
    pass
(lesson / "index.html").write_text(PAGE.format(lang=lang, title=spec.get("title", lesson.name)))
print(f"page: {lesson / 'index.html'}")
