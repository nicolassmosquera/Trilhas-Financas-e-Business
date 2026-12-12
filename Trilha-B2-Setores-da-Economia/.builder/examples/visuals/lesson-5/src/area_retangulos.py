"""Animation `area-retangulos` of the example lesson.

Each next_section is a chapter (a stretch of scroll); each self.region(...) is
a target the tutor can spotlight.
"""

from manim import *

from cena_base import LessonScene, decimal
from common import axes_and_curve, rectangles, riemann


class AreaRetangulos(LessonScene):
    def construct(self):
        # the first frame already shows the title: never a black first frame
        self.next_section("pergunta")
        title = VGroup(
            Text("Aula 5", font_size=26, color=GREY_B),
            Text("A integral como limite de somas", font_size=46),
        ).arrange(DOWN, buff=0.3)
        self.add(title)
        self.wait(0.8)
        self.play(FadeOut(title, shift=UP * 0.3), run_time=0.9)

        ax, curve, labels = axes_and_curve()
        question = Text("Quanto vale a área sob a curva?", font_size=34).to_edge(UP)
        self.play(Create(ax), FadeIn(labels[1:]))
        self.play(Create(curve), Write(labels[0]))
        self.play(FadeIn(question, shift=DOWN * 0.2))
        self.wait(1.5)

        self.next_section("quatro")

        def panel(n: int):
            return (
                VGroup(Text(f"n = {n}", font_size=34), Text(f"soma = {decimal(riemann(n, 0))}", font_size=34))
                .arrange(DOWN, aligned_edge=LEFT, buff=0.25)
                .next_to(ax, RIGHT, buff=0.7).align_to(ax, UP).shift(DOWN * 0.3)
            )

        r = rectangles(ax, curve, 4, color=[BLUE, PURPLE])
        p = panel(4)
        self.play(FadeOut(question), Create(r), FadeIn(p))
        self.region("retangulos", r)
        self.region("soma-n4", p)
        self.wait(2)

        self.next_section("refinar")
        for n in (8, 16, 64):
            self.play(Transform(r, rectangles(ax, curve, n, color=[BLUE, PURPLE])), Transform(p, panel(n)), run_time=1.3)
            self.wait(0.9)
        self.region("soma-n64", p)

        self.next_section("area")
        area = ax.get_area(curve, x_range=[0, 1], color=GREEN, opacity=0.55)
        exact = Text("área exata = 1/3 ≈ 0,3333", font_size=30, color=GREEN).next_to(p, DOWN, aligned_edge=LEFT, buff=0.6)
        self.play(FadeOut(r), FadeIn(area), Write(exact))
        self.region("area-exata", exact)
        self.region("comparacao", VGroup(p, exact))
        self.wait(2.5)  # end on a hold: the end of the scroll shows this frame
