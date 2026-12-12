"""Base for every manim scene of a course (build time only).

    from cena_base import LessonScene, decimal

    class MyAnimation(LessonScene):
        def construct(self):
            self.next_section("first-chapter")   # each section = one chapter
            ...
            self.play(Write(total))
            self.region("total", total)           # a target the tutor can spotlight

`region(name, mobject)` records where the object is on screen and when. The
build (render_manim.py) writes it to visuals.json; in the lesson the tutor
calls viz.spotlight("total", "...") without guessing coordinates.

Anything shared by the scenes of ONE lesson (axes, a function, helpers) goes in
that lesson's own src/ (e.g. src/common.py); render_manim.py puts both this
folder and the lesson's src/ on the import path.
"""

import json
import os

from manim import DR, UL, Scene, config

# One palette for the whole course: keep animations of different units coherent.
PALETTE = {
    "ink": "#F2EDE4",
    "muted": "#9A968E",
    "accent": "#F5B971",
    "a": "#58C4DD",
    "b": "#5CD0B3",
    "c": "#C55F73",
    "good": "#83C167",
}


def decimal(x: float, places: int = 4, comma: bool = True) -> str:
    """Number as the learner writes it: decimal comma by default (pt)."""
    s = f"{x:.{places}f}"
    return s.replace(".", ",") if comma else s


class LessonScene(Scene):
    """Mix with ThreeDScene / MovingCameraScene when needed:
    class X(LessonScene, ThreeDScene). For objects whose screen position the
    mobject coordinates don't give (3D, moved camera), use region_box."""

    def setup(self):
        super().setup()
        self.regions = {}

    def region_box(self, name: str, x: float, y: float, w: float, h: float):
        """Region given directly as fractions of the frame (x, y from top-left)."""
        self.regions[name] = {"t": round(self.renderer.time, 2),
                              "x": round(x, 4), "y": round(y, 4), "w": round(w, 4), "h": round(h, 4)}

    def region(self, name: str, mob, pad: float = 0.15):
        fw, fh = config.frame_width, config.frame_height
        x0, y0, _ = mob.get_corner(UL)
        x1, y1, _ = mob.get_corner(DR)
        x0, y0, x1, y1 = x0 - pad, y0 + pad, x1 + pad, y1 - pad
        self.regions[name] = {
            "t": round(self.renderer.time, 2),
            "x": round((x0 + fw / 2) / fw, 4),
            "y": round((fh / 2 - y0) / fh, 4),
            "w": round((x1 - x0) / fw, 4),
            "h": round((y0 - y1) / fh, 4),
        }

    def tear_down(self):
        out = os.environ.get("REGIONS_JSON")
        if out:
            with open(out, "w") as f:
                json.dump(self.regions, f)
