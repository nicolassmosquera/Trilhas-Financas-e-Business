"""Animation `duas-regras` of the example lesson: left × right sums.

Starts in exactly the framing where the previous animation ended, so the video
switch during the scroll reads as one continuous animation.
"""

from manim import *

from cena_base import LessonScene, decimal
from common import axes_and_curve, rectangles, riemann


class DuasRegras(LessonScene):
    def construct(self):
        ax, curve, labels = axes_and_curve()

        def panel(n: int):
            rows = VGroup(
                Text(f"n = {n}", font_size=32),
                Text(f"esquerda = {decimal(riemann(n, 0))}", font_size=32, color=BLUE_B),
                Text(f"direita  = {decimal(riemann(n, 1))}", font_size=32, color=TEAL_B),
            ).arrange(DOWN, aligned_edge=LEFT, buff=0.22)
            return rows.next_to(ax, RIGHT, buff=0.7).align_to(ax, UP).shift(DOWN * 0.3)

        def difference(n: int, ref):
            return Text(f"diferença = 1/{n}", font_size=30, color=YELLOW).next_to(ref, DOWN, aligned_edge=LEFT, buff=0.5)

        self.next_section("pergunta-direita")
        self.add(ax, curve, labels)
        left = rectangles(ax, curve, 8, "left", BLUE).set_z_index(2)
        p = panel(8)
        p[2].set_opacity(0)
        self.play(Create(left), FadeIn(p[:2]))
        question = Text("E se a altura viesse do lado direito?", font_size=32).to_edge(UP)
        self.play(FadeIn(question, shift=DOWN * 0.2))
        self.wait(1.5)

        self.next_section("direita")
        right = rectangles(ax, curve, 8, "right", TEAL, opacity=0.5).set_z_index(1)
        self.play(FadeOut(question), FadeIn(right), p[2].animate.set_opacity(1))
        self.region("valores", p[1:])
        self.wait(2)

        self.next_section("sanduiche")
        phrase = Text("A área fica presa entre as duas somas", font_size=32).to_edge(UP)
        d = difference(8, p)
        self.play(FadeIn(phrase, shift=DOWN * 0.2), Write(d))
        self.region("diferenca", d)
        self.wait(1.5)
        for n in (16, 64):
            new = panel(n)
            self.play(
                Transform(left, rectangles(ax, curve, n, "left", BLUE).set_z_index(2)),
                Transform(right, rectangles(ax, curve, n, "right", TEAL, opacity=0.5).set_z_index(1)),
                Transform(p, new),
                Transform(d, difference(n, new)),
                run_time=1.3,
            )
            self.wait(0.9)
        self.region("diferenca-n64", d)

        self.next_section("limite")
        area = ax.get_area(curve, x_range=[0, 1], color=GREEN, opacity=0.55)
        conclusion = Text("As duas convergem para 1/3", font_size=34, color=GREEN).to_edge(UP)
        self.play(FadeOut(left), FadeOut(right), FadeIn(area), Transform(phrase, conclusion))
        self.region("conclusao", phrase)
        self.wait(2.5)
