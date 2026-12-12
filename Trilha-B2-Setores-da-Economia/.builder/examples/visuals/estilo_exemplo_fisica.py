"""FIS-32 visual language, shared by every unit's scenes (build time only).

    from estilo_fis32 import *

One meaning, one color, in every unit: a learner who saw E in amber and B in
teal in unit 2 reads unit 15 without a legend. Sizes are for 1080p full-screen
viewing in a side pane, so nothing smaller than these.
"""

import numpy as np
from manim import (DOWN, LEFT, ORIGIN, RIGHT, UP, Arrow, Arrow3D, Circle, Dot, MathTex, Text,
                   VGroup, WHITE)

# ── colors by physical meaning ──────────────────────────────────────────
COR = {
    "fundo": "#000000",
    "tinta": "#F2EDE4",     # text, neutral objects
    "apagado": "#9A968E",   # axes, guides, dimmed context
    "pos": "#FF6B5E",       # positive charge (and +σ, +λ)
    "neg": "#4EA8DE",       # negative charge
    "E": "#F5B971",         # electric field E, and D in unit 8
    "B": "#5CD0B3",         # magnetic field B, and H in unit 18
    "F": "#E07BE0",         # forces and torques
    "v": "#B8E986",         # velocities, drift
    "I": "#FFD166",         # current I, J, K
    "A": "#9D8CFF",         # vector potential A, dipole moments p and m
    "V": "#C3A6FF",         # scalar potential, equipotentials
    "energia": "#83C167",   # energy, work, "check" marks
    "destaque": "#FFFFFF",  # the one thing to look at now
}
COR_POT = ["#2B6CB0", "#4EA8DE", "#1A1A1A", "#FF6B5E", "#C53030"]  # V map: − → 0 → +

# ── sizes (manim units at the default 14.2 × 8 frame) ───────────────────
TAM = {"titulo": 48, "texto": 34, "formula": 46, "rotulo": 40, "nota": 30}  # the pane shows ~700 px wide
TRACO_SETA = 7          # arrows read at a glance
TRACO_LINHA = 3.5       # field lines, curves


def texto(s: str, tam: str = "texto", cor: str = "tinta", **kw) -> Text:
    return Text(s, font_size=TAM[tam], color=COR.get(cor, cor), **kw)


def formula(*tex: str, tam: str = "formula", cor: str = "tinta", **kw) -> MathTex:
    return MathTex(*tex, font_size=TAM[tam], color=COR.get(cor, cor), **kw)


def carga(sinal: int = 1, raio: float = 0.26, rotulo: str | None = None) -> VGroup:
    """A charge: filled disc with + or −, optional label beside it."""
    cor = COR["pos"] if sinal > 0 else COR["neg"]
    disco = Circle(radius=raio, color=cor, fill_color=cor, fill_opacity=1, stroke_width=0)
    halo = Circle(radius=raio * 1.55, color=cor, stroke_width=2, stroke_opacity=0.45)
    sig = MathTex("+" if sinal > 0 else "-", font_size=int(raio * 150), color="#111111").move_to(disco)
    g = VGroup(halo, disco, sig)
    if rotulo:
        g.add(MathTex(rotulo, font_size=TAM["rotulo"], color=cor).next_to(disco, UP + RIGHT, buff=0.08))
    return g


def seta(ini, fim, cor: str = "E", traco: float = TRACO_SETA, **kw) -> Arrow:
    """A thick 2D vector arrow from ini to fim (no buff: it starts where it starts)."""
    ini, fim = np.array(ini, dtype=float), np.array(fim, dtype=float)
    comp = np.linalg.norm(fim - ini)
    return Arrow(ini, fim, buff=0, color=COR.get(cor, cor), stroke_width=traco,
                 max_tip_length_to_length_ratio=min(0.35, 0.28 / max(comp, 1e-6) + 0.12),
                 max_stroke_width_to_length_ratio=12, **kw)


def seta3d(ini, fim, cor: str = "E", **kw) -> Arrow3D:
    return Arrow3D(np.array(ini, dtype=float), np.array(fim, dtype=float), color=COR.get(cor, cor),
                   thickness=0.03, height=0.25, base_radius=0.08, **kw)


def rotular(mob, tex: str, direcao=UP, cor: str | None = None, buff: float = 0.12) -> MathTex:
    """A MathTex label next to mob, in mob's color unless told otherwise."""
    c = COR.get(cor, cor) if cor else mob.get_color()
    return MathTex(tex, font_size=TAM["rotulo"], color=c).next_to(mob, direcao, buff=buff)


def campo_pontual(q: float, fonte, ponto, k: float = 1.0):
    """E of a point charge (arbitrary units): k q 𝔯̂/𝔯², 𝔯 from source to point."""
    r = np.array(ponto, dtype=float) - np.array(fonte, dtype=float)
    d = np.linalg.norm(r)
    return np.zeros(3) if d < 1e-6 else k * q * r / d**3


def campo_cargas(cargas, ponto, k: float = 1.0):
    """Superposition: cargas = [(q, position), ...]."""
    return sum((campo_pontual(q, p, ponto, k) for q, p in cargas), np.zeros(3))


def cartao_titulo(titulo: str, subtitulo: str | None = None) -> VGroup:
    """Opening card: big centered title (and a line under it). Show it, hold ~1.5 s,
    then shrink it to a corner or fade it: the stage belongs to the physics."""
    t = texto(titulo, "titulo")
    g = VGroup(t)
    if subtitulo:
        g.add(texto(subtitulo, "texto", "apagado").next_to(t, DOWN, buff=0.3))
    return g.move_to(ORIGIN)


__all__ = ["COR", "COR_POT", "TAM", "TRACO_SETA", "TRACO_LINHA", "texto", "formula", "carga", "seta",
           "seta3d", "rotular", "campo_pontual", "campo_cargas", "cartao_titulo"]


# Every render audits itself (text over text/drawings, off-frame text, type-1 reappearance, tilted 3D text):
# report in .builder/work/frames/lesson-<id>/auditoria/. See .builder/tools/auditoria.py.
try:
    import auditoria  # noqa: F401
except Exception as _e:  # never breaks a render
    import sys as _sys
    print("[auditoria] off:", _e, file=_sys.stderr)
