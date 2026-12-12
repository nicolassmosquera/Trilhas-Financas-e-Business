"""Shared by the scenes of this lesson only: same axes, same function, same framing,
so one animation can start exactly where the previous one ended."""

from manim import BLUE, DOWN, GREY_B, LEFT, ORANGE, Axes, Text, VGroup


def f(x: float) -> float:
    return x * x


def riemann(n: int, shift: float) -> float:
    """Riemann sum of x² on [0,1]: shift 0 = left, 1 = right, 0.5 = midpoint."""
    return sum(f((i + shift) / n) for i in range(n)) / n


def axes_and_curve():
    ax = Axes(
        x_range=[0, 1.05, 0.25], y_range=[0, 1.05, 0.25], x_length=6.5, y_length=4.6,
        tips=False, axis_config={"color": GREY_B},
    ).to_edge(DOWN, buff=0.7).to_edge(LEFT, buff=0.8)
    # the curve and its label always in front of the filled rectangles
    curve = ax.plot(f, x_range=[0, 1], color=ORANGE, stroke_width=5).set_z_index(5)
    labels = VGroup(
        Text("f(x) = x²", font_size=30, color=ORANGE).next_to(ax.c2p(0.62, 1), LEFT, buff=0).set_z_index(5),
        Text("0", font_size=24).next_to(ax.c2p(0, 0), DOWN),
        Text("1", font_size=24).next_to(ax.c2p(1, 0), DOWN),
    )
    return ax, curve, labels


def rectangles(ax, curve, n: int, side: str = "left", color=BLUE, opacity: float = 0.65):
    return ax.get_riemann_rectangles(
        curve, x_range=[0, 1], dx=1 / n, input_sample_type=side,
        stroke_width=1.2 if n < 30 else 0.4, fill_opacity=opacity, color=color,
    )
