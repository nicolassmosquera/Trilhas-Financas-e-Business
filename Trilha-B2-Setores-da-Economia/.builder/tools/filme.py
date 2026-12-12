"""Tira de filme: um quadro a cada PASSO segundos do vídeo, em folhas 3×3 (640×360 por quadro, com o tempo
escrito em cada quadro). Ao contrário da folha de quadros (só fins de capítulo), mostra a animação inteira —
é onde se vê o número que chega antes do rótulo, o texto que sobe por cima de outro, a seta que encolhe torta.

Uso:
  uv run --project ~/manimations python .builder/tools/filme.py media/lesson-<id>/<anim>.mp4 [--passo 0.5] [--de 20 --ate 35]
Saída: .builder/work/frames/lesson-<id>/filme/<anim>_NN.png (apaga as folhas antigas da mesma animação).
"""
import argparse
from pathlib import Path

import av
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
ap = argparse.ArgumentParser()
ap.add_argument("video")
ap.add_argument("--passo", type=float, default=0.5)
ap.add_argument("--de", type=float, default=0.0)
ap.add_argument("--ate", type=float, default=1e9)
a = ap.parse_args()

v = Path(a.video).resolve()
lesson = v.parent.name
anim = v.stem
out = ROOT / ".builder" / "work" / "frames" / lesson / "filme"
out.mkdir(parents=True, exist_ok=True)
for old in out.glob(f"{anim}_*.png"):
    old.unlink()

W, H, C, R = 640, 360, 3, 3
try:
    fonte = ImageFont.truetype("DejaVuSans-Bold.ttf", 26)
except Exception:
    fonte = ImageFont.load_default()

quadros, prox = [], a.de
c = av.open(str(v))
for fr in c.decode(c.streams.video[0]):
    t = float(fr.time)
    if t < prox - 1e-6:
        continue
    if t > a.ate:
        break
    im = fr.to_image().resize((W, H), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    d.rectangle([W - 92, H - 32, W, H], fill=(40, 40, 40))
    d.text((W - 86, H - 30), f"{t:5.2f}", fill=(255, 230, 80), font=fonte)
    quadros.append(im)
    prox += a.passo
c.close()

n = 0
for i in range(0, len(quadros), C * R):
    folha = Image.new("RGB", (W * C + 4 * (C - 1), H * R + 4 * (R - 1)), (90, 90, 90))
    for k, im in enumerate(quadros[i:i + C * R]):
        folha.paste(im, ((k % C) * (W + 4), (k // C) * (H + 4)))
    n += 1
    folha.save(out / f"{anim}_{n:02d}.png")
print(f"{anim}: {len(quadros)} quadros em {n} folhas → {out.relative_to(ROOT)}/{anim}_NN.png")
