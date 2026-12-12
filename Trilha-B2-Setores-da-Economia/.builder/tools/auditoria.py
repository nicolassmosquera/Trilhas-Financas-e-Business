"""Auditoria automática de cada render. O módulo de estilo do curso termina com `import auditoria`, e
assim toda cena que usa o estilo é auditada sem mudar nada nela (render_manim.py põe .builder/tools no path).

Durante cada `play` (a cada ~0,1 s de animação, e no fim de cada `play`) olha a tela e anota:

  SOBREPOSICAO  texto × texto: as caixas de dois textos visíveis se cruzam (ex.: "2,2" sobre "0,747",
                "E se a carga…" sobre "dq = …", fórmula nova escrita sobre a antiga).
  SOBRE_DESENHO texto × desenho: traços/contornos visíveis (setas, linhas de campo, anéis, eixos)
                passam por dentro da caixa de um texto (ex.: título "Linhas de campo" sobre as setas).
  REAPARECE     o mesmo texto fica visível, some e volta em menos de 2,5 s — o erro tipo 1
                (posto em cena antes do FadeIn, ou FadeOut + FadeIn do mesmo rótulo).
  FORA_DO_QUADRO texto visível que sai do quadro ou encosta na borda (ex.: frase cortada à direita).
  DEITADO       num ThreeDScene, texto que não está fixo no quadro: aparece inclinado/deitado em 3D.

Relatório: .builder/work/frames/lesson-<id>/auditoria/<arquivo-da-cena>.txt, um intervalo de tempo por
linha (tempo do vídeo, em s). Meta: relatório vazio. Um item correto (ex.: rótulo que de propósito fica
sobre a linha que ele nomeia) pode ficar, com uma linha de justificativa no relatório do agente.
"""
import atexit
import sys
from pathlib import Path

import numpy as np

try:
    from manim import (Scene, ThreeDScene, Text, MarkupText, MathTex, Tex, SingleStringMathTex,
                       DecimalNumber, VMobject)
    try:
        from manim import Surface
    except Exception:  # pragma: no cover
        Surface = ()
except Exception:  # manim ausente: nada a fazer
    Scene = None

ROOT = Path(__file__).resolve().parents[2]
PASSO = 0.1          # s entre verificações dentro de um play
VIS = 0.12           # opacidade mínima para contar como visível
ENCOLHE = 0.08       # caixa do texto encolhida 8% de cada lado antes de testar SOBRE_DESENHO
FOLGA = 0.03         # texto × texto: acusa se as caixas se cruzam mais que isto (unidades da cena) nos dois eixos
MIN_PTS = 3          # pontos de desenho dentro da caixa para acusar SOBRE_DESENHO
GAP = 0.35           # junta ocorrências separadas por menos que isto num intervalo
REAP = 2.5           # some e volta em menos que isto → REAPARECE
MARGEM = 0.12        # texto a menos disto da borda do quadro → FORA_DO_QUADRO
SINAIS = {"+", "-", "−", "+q", "-q"}  # glifo de carga: ignorado em SOBRE_DESENHO

_TEXTO = tuple(c for c in (Text, MarkupText, MathTex, Tex, SingleStringMathTex, DecimalNumber)
               if Scene is not None)
_registros = {}      # arquivo → {chave: [tempos]}
_eventos = {}        # arquivo → lista de linhas REAPARECE/DEITADO


def _nome(m):
    try:
        if isinstance(m, DecimalNumber):
            return f"{m.get_value():.3g}"
        if hasattr(m, "tex_string"):
            s = m.tex_string
        elif hasattr(m, "text"):
            s = m.text
        elif hasattr(m, "original_text"):
            s = m.original_text
        else:
            s = type(m).__name__
    except Exception:
        s = type(m).__name__
    s = " ".join(str(s).split())
    return s[:48]


def _opac(m):
    o = 0.0
    for f in m.get_family():
        if not isinstance(f, VMobject) or len(f.points) == 0:
            continue
        try:
            if f.fill_rgbas is not None and len(f.fill_rgbas):
                o = max(o, float(np.max(f.fill_rgbas[:, 3])))
            if f.stroke_width and f.stroke_rgbas is not None and len(f.stroke_rgbas):
                o = max(o, float(np.max(f.stroke_rgbas[:, 3])))
        except Exception:
            pass
    return o


def _proj(scene, leaf, pts):
    cam = scene.renderer.camera
    if hasattr(cam, "transform_points_pre_display") and isinstance(scene, ThreeDScene):
        try:
            return cam.transform_points_pre_display(leaf, pts)
        except Exception:
            return pts
    return pts


def _caixa(scene, m):
    lo, hi = None, None
    for f in m.get_family():
        if len(getattr(f, "points", [])) == 0:
            continue
        p = _proj(scene, f, f.points)[:, :2]
        a, b = p.min(0), p.max(0)
        lo = a if lo is None else np.minimum(lo, a)
        hi = b if hi is None else np.maximum(hi, b)
    if lo is None:
        return None
    return np.array([lo[0], lo[1], hi[0], hi[1]])


def _amostras(p):
    """Pontos ao longo das cúbicas de um VMobject (5 por curva), não só as âncoras."""
    n = (len(p) // 4) * 4
    if n == 0:
        return p
    c = p[:n].reshape(-1, 4, p.shape[1])
    ts = np.linspace(0, 1, 5)
    B = np.stack([(1 - ts) ** 3, 3 * ts * (1 - ts) ** 2, 3 * ts ** 2 * (1 - ts), ts ** 3], 1)  # 5×4
    return np.einsum("tk,ckd->ctd", B, c).reshape(-1, p.shape[1])


def _coleta(scene):
    textos, desenhos = [], []

    def anda(m, dentro_de_superficie=False):
        if Surface and isinstance(m, Surface):
            return
        if isinstance(m, _TEXTO):
            textos.append(m)
            return
        if isinstance(m, VMobject) and len(m.points):
            desenhos.append(m)
        for s in m.submobjects:
            anda(s)

    for m in scene.mobjects:
        anda(m)
    return textos, desenhos


def _arquivo(scene):
    try:
        f = Path(sys.modules[type(scene).__module__].__file__).resolve()
        return f
    except Exception:
        return None


def _checa(scene, t):
    arq = _arquivo(scene)
    if arq is None:
        return
    reg = _registros.setdefault(arq, {})
    textos, desenhos = _coleta(scene)
    vis = []
    for m in textos:
        if _opac(m) < VIS:
            continue
        c = _caixa(scene, m)
        if c is None or (c[2] - c[0]) * (c[3] - c[1]) < 1e-4:
            continue
        vis.append((m, c, _nome(m)))

    # REAPARECE / DEITADO
    est = getattr(scene, "_aud_est", None)
    if est is None:
        est = scene._aud_est = {}
    agora = {n for _, _, n in vis}
    for n in agora | set(est):
        st = est.setdefault(n, {"vis": False, "sumiu": None, "visto": False})
        if n in agora:
            if not st["vis"] and st["sumiu"] is not None and t - st["sumiu"] < REAP:
                _eventos.setdefault(arq, []).append(
                    f"REAPARECE     t={st['sumiu']:.2f}→{t:.2f} s  «{n}» sumiu e voltou (tipo 1)")
            st["vis"], st["visto"] = True, True
        elif st["vis"]:
            st["vis"], st["sumiu"] = False, t

    try:
        inclinada = abs(float(scene.renderer.camera.get_phi())) > 0.05
    except Exception:
        inclinada = False
    if isinstance(scene, ThreeDScene) and inclinada:
        fixos = getattr(scene.renderer.camera, "fixed_in_frame_mobjects", set())
        ja = getattr(scene, "_aud_deitado", set())
        scene._aud_deitado = ja
        for m, _, n in vis:
            folhas = [f for f in m.get_family() if len(getattr(f, "points", []))]
            if folhas and not all(f in fixos for f in folhas) and n not in ja:
                ja.add(n)
                _eventos.setdefault(arq, []).append(
                    f"DEITADO       t={t:.2f} s  «{n}» não está fixo no quadro (fica inclinado em 3D)")

    # FORA_DO_QUADRO — texto visível que passa da borda do quadro (ou encosta nela)
    try:
        cam = scene.renderer.camera
        if hasattr(cam, "frame") and not isinstance(scene, ThreeDScene):
            cx, cy = cam.frame.get_center()[:2]
            hw, hh = cam.frame.width / 2, cam.frame.height / 2
        else:
            from manim import config as _cfg
            cx, cy, hw, hh = 0.0, 0.0, _cfg.frame_width / 2, _cfg.frame_height / 2
        for m, c, n in vis:
            if c[0] < cx - hw + MARGEM or c[2] > cx + hw - MARGEM or c[1] < cy - hh + MARGEM or c[3] > cy + hh - MARGEM:
                reg.setdefault(("FORA_DO_QUADRO", f"«{n}»"), []).append(t)
    except Exception:
        pass

    # SOBREPOSICAO
    def enc(c):
        w, h = c[2] - c[0], c[3] - c[1]
        return np.array([c[0] + ENCOLHE * w, c[1] + ENCOLHE * h, c[2] - ENCOLHE * w, c[3] - ENCOLHE * h])

    for i in range(len(vis)):
        a = vis[i][1]
        for j in range(i + 1, len(vis)):
            if vis[i][0] is vis[j][0]:
                continue
            b = vis[j][1]
            iw = min(a[2], b[2]) - max(a[0], b[0])
            ih = min(a[3], b[3]) - max(a[1], b[1])
            if iw > FOLGA and ih > FOLGA:
                na, nb = sorted([vis[i][2], vis[j][2]])
                reg.setdefault(("SOBREPOSICAO", f"«{na}» × «{nb}»"), []).append(t)

    # SOBRE_DESENHO
    if not vis:
        return
    texto_folhas = set()
    for m, _, _ in vis:
        texto_folhas.update(id(f) for f in m.get_family())
    pts_list = []
    for d in desenhos:
        if id(d) in texto_folhas:
            continue
        try:
            so = float(np.max(d.stroke_rgbas[:, 3])) if (d.stroke_width and len(d.stroke_rgbas)) else 0.0
            fo = float(np.max(d.fill_rgbas[:, 3])) if len(d.fill_rgbas) else 0.0
        except Exception:
            continue
        if max(so, fo) < VIS:
            continue
        p = _proj(scene, d, _amostras(d.points))[:, :2]
        pts_list.append(p)
    if not pts_list:
        return
    P = np.concatenate(pts_list)
    for m, c, n in vis:
        if n in SINAIS:      # sinal dentro do círculo da própria carga
            continue
        a = enc(c)
        dentro = (P[:, 0] > a[0]) & (P[:, 0] < a[2]) & (P[:, 1] > a[1]) & (P[:, 1] < a[3])
        if int(dentro.sum()) >= MIN_PTS:
            reg.setdefault(("SOBRE_DESENHO", f"«{n}»"), []).append(t)


def _intervalos(ts):
    ts = sorted(ts)
    out, a, b = [], ts[0], ts[0]
    for x in ts[1:]:
        if x - b > GAP:
            out.append((a, b))
            a = x
        b = x
    out.append((a, b))
    return out


def _escreve():
    for arq in set(_registros) | set(_eventos):
        try:
            lesson = arq.parents[1].name
            pasta = ROOT / ".builder" / "work" / "frames" / lesson / "auditoria"
            pasta.mkdir(parents=True, exist_ok=True)
            linhas = []
            for (tipo, quem), ts in sorted(_registros.get(arq, {}).items(), key=lambda kv: min(kv[1])):
                for a, b in _intervalos(ts):
                    linhas.append((a, f"{tipo:<13} t={a:.2f}–{b:.2f} s  {quem}"))
            for e in _eventos.get(arq, []):
                try:
                    a = float(e.split("t=")[1].split("→")[0].split(" ")[0])
                except Exception:
                    a = 0.0
                linhas.append((a, e))
            linhas.sort()
            txt = "\n".join(l for _, l in linhas)
            (pasta / (arq.stem.replace("_", "-") + ".txt")).write_text(
                (txt + "\n") if txt else "(vazio: nenhum problema encontrado)\n", encoding="utf-8")
        except Exception as ex:  # nunca derruba o render
            print("[auditoria] falhou ao escrever:", ex, file=sys.stderr)


if Scene is not None and not getattr(Scene, "_aud_instalada", False):
    Scene._aud_instalada = True
    _orig_pi = Scene.play_internal
    _orig_ut = Scene.update_to_time

    def play_internal(self, skip_rendering=False):
        self._aud_t0 = float(getattr(self.renderer, "time", 0.0))
        self._aud_ult = -1.0
        r = _orig_pi(self, skip_rendering)
        try:
            _checa(self, self._aud_t0 + float(getattr(self, "duration", 0.0)))
        except Exception as ex:
            print("[auditoria]", ex, file=sys.stderr)
        return r

    def update_to_time(self, t):
        _orig_ut(self, t)
        try:
            if t - getattr(self, "_aud_ult", -1.0) >= PASSO:
                self._aud_ult = t
                _checa(self, getattr(self, "_aud_t0", 0.0) + t)
        except Exception as ex:
            print("[auditoria]", ex, file=sys.stderr)

    Scene.play_internal = play_internal
    Scene.update_to_time = update_to_time
    atexit.register(_escreve)
