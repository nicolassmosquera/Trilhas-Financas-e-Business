"""3D kit for lesson scenes (build time only). Found the hard way in FIS-32 unit 2.

    from manim import ThreeDScene
    from cena_base import LessonScene
    from cena3d import Cena3D, seta3

    class MyScene(Cena3D, LessonScene, ThreeDScene):
        def construct(self):
            self.iniciar3d(phi=66, theta=-52, anc=(0, 0, 1.3))   # anchor point of the world
            label = self.etiqueta(r"P", lambda: p.get_center(), color="#FFFFFF")
            self.painel(formula)                                  # screen-fixed formulas
            self.regiao3d("ponto-P", [p.get_center()])            # region from 3D points

Why:
- Arrow3D builds a mesh per arrow and makes Cairo renders crawl: `seta3` is a
  thick stroke plus a flat head turned toward the camera — same look, fast.
- ThreeDCamera uses frame_center for the 3D projection AND the 2D pixel
  mapping, so moving it also shifts fixed-in-frame labels (and the figure
  twice). `CamSemDuplo` keeps the pixel mapping at the origin and projects
  around `centro3d`.
- `Cena3D` keeps a chosen world point (the anchor) at a fixed screen position
  while the camera orbits or zooms — the figure stays left of a formula panel
  — glues flat, crisp labels to 3D points, and turns 3D points into regions.
Never rebuild a Surface inside always_redraw every frame: build once, move it.
"""

import numpy as np
from manim import Line, Polygon, VGroup
from manim.camera.three_d_camera import ThreeDCamera as _Cam3D

VISTA = {"d": np.array([0.4, -0.5, 0.75])}   # unit vector origin → camera, kept current by Cena3D


def seta3(ini, fim, cor, grossa: float = 1.0) -> VGroup:
    """Light 3D arrow: thick stroke + flat triangular head facing the camera."""
    ini, fim = np.array(ini, dtype=float), np.array(fim, dtype=float)
    d = fim - ini
    n = np.linalg.norm(d)
    u = d / max(n, 1e-9)
    th = min(0.34 * grossa, 0.45 * n)
    base = fim - u * th
    side = np.cross(u, VISTA["d"])
    if np.linalg.norm(side) < 1e-6:
        side = np.cross(u, np.array([1.0, 0, 0]))
    side = side / np.linalg.norm(side) * 0.12 * grossa
    haste = Line(ini, base + u * 0.02, color=cor, stroke_width=9 * grossa)
    ponta = Polygon(fim, base + side, base - side, color=cor, fill_color=cor, fill_opacity=1, stroke_width=1.5)
    return VGroup(haste, ponta)


class CamSemDuplo(_Cam3D):
    """Pixel mapping always at the origin; the 3D projection looks at `centro3d`."""

    centro3d = np.zeros(3)

    @property
    def frame_center(self):
        return np.zeros(3)

    @frame_center.setter
    def frame_center(self, p):
        self.centro3d = np.array(p, dtype=float)

    def project_points(self, points):
        fd = self.get_focal_distance()
        zoom = self.get_zoom()
        rot = self.get_rotation_matrix()
        pts = np.dot(points - self.centro3d, rot.T)
        zs = pts[:, 2]
        fator = np.where(fd - zs > 0, fd / np.where(fd - zs == 0, 1, fd - zs), 1e6)
        pts[:, 0] *= fator * zoom
        pts[:, 1] *= fator * zoom
        return pts


class Cena3D:
    """Mixin, first in the bases: class X(Cena3D, LessonScene, ThreeDScene)."""

    ANC_TELA = np.array([-2.7, -0.15, 0.0])   # where the anchor sits on screen

    def __init__(self, *a, **kw):
        kw.setdefault("camera_class", CamSemDuplo)
        super().__init__(*a, **kw)

    def iniciar3d(self, phi=66, theta=-52, zoom=1.0, anc=(0, 0, 1.3)):
        from manim import DEGREES, VectorizedPoint
        self.set_camera_orientation(phi=phi * DEGREES, theta=theta * DEGREES, zoom=zoom)
        self.anc = VectorizedPoint(np.array(anc, dtype=float))        # move it to re-aim the camera
        self.tela_pt = VectorizedPoint(self.ANC_TELA.copy())          # move it to slide the figure
        self.anc_ativo = True

        def seguir(dt):
            ph, th = self.camera.get_phi(), self.camera.get_theta()
            VISTA["d"] = np.array([np.cos(th) * np.sin(ph), np.sin(th) * np.sin(ph), np.cos(ph)])
            if not self.anc_ativo:
                return
            rot = self.camera.generate_rotation_matrix()
            self.camera.centro3d = self.anc.get_center() - rot.T @ (self.tela_pt.get_center() / self.camera.get_zoom())
        self.add_updater(seguir)
        seguir(0)

    def tela(self, p):
        """Screen position (frame coordinates) of a 3D point."""
        return self.camera.project_point(np.array(p, dtype=float))

    def etiqueta(self, tex, fn, off=(0, 0.45, 0), color="#F2EDE4", font_size=40, **kw):
        """A flat MathTex that follows the 3D point fn() on screen, offset by `off`."""
        from manim import MathTex
        m = MathTex(tex, font_size=font_size, color=color, **kw)
        o = np.array(off, dtype=float)
        m.add_updater(lambda x: x.move_to(self.tela(fn()) + o))
        self.add_fixed_in_frame_mobjects(m)
        m.update()
        return m

    def painel(self, *mobs):
        """Formulas and texts that live on the screen, not in the world — ADDED NOW, VISIBLE AT ONCE.
        Never follow painel(x) by FadeIn(x)/Write(x): x shows at full opacity until that play starts,
        then the fade restarts from zero (it flashes, vanishes, reappears). Use fixar(x) for that."""
        for m in mobs:
            self.add_fixed_in_frame_mobjects(m)
        return mobs[0] if len(mobs) == 1 else mobs

    def fixar(self, *mobs):
        """Register screen-fixed formulas/texts WITHOUT adding them: introduce them later with
        FadeIn/Write/Create, which adds them at the right moment. Live text rebuilt each frame
        (always_redraw / become) must re-register its new glyphs: see fixar_vivo."""
        self.camera.add_fixed_in_frame_mobjects(*mobs)
        return mobs[0] if len(mobs) == 1 else mobs

    def fixar_vivo(self, m):
        """For a screen-fixed mobject rebuilt every frame (always_redraw, become): keep every new
        glyph fixed in frame, otherwise a digit that appears later floats as a 3D object."""
        m.add_updater(lambda x: self.camera.add_fixed_in_frame_mobjects(*x.get_family()))
        return m

    def regiao3d(self, nome, pontos, pad=0.3):
        """A spotlight region around the screen projection of 3D points (needs LessonScene)."""
        from manim import config
        pts = np.array([self.tela(p) for p in pontos])
        x0, y0 = pts[:, 0].min() - pad, pts[:, 1].max() + pad
        x1, y1 = pts[:, 0].max() + pad, pts[:, 1].min() - pad
        fw, fh = config.frame_width, config.frame_height
        self.region_box(nome, (x0 + fw / 2) / fw, (fh / 2 - y0) / fh, (x1 - x0) / fw, (y0 - y1) / fh)
