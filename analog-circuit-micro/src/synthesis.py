"""Assemble the capstone from course figures and render its static/printable baseline."""
import html
import re

from example_circuits import dot, ground, label, resistor, source, wire
from mdconv import fig_html


def signal_chain():
    # Port coordinates remain shared by wires, junctions and device leads.
    elements = [
        # Source, source impedance, AC coupling and gate bias.
        source(42, 225, True), ground(42, 266), wire("M42 240v26 M42 210v-58h27"),
        resistor(99, 152), wire("M129 152h35m0-13v26m8-26v26m0-13h100"),
        label(99, 132, "1 kΩ", True), label(167, 124, "0.10 µF", True),
        label(42, 307, "信号源", True), dot(212, 152), wire("M212 152v39m0 60v18m-8 0h16"),
        resistor(212, 221, 90), label(188, 219, "RG", True),
        label(212, 296, "−2.8 V", True), label(221, 249, "100 kΩ"), label(228, 141, "G"),
        # Four-terminal enhancement NMOS, body returned to source.
        wire("M272 133v44 M280 126v12m0 5v13m0 5v13 M280 130h26v-32 M280 171h26v27 M306 182h-15v-32h-10"),
        '<path d="M282 150l7 -4v8z" fill="currentColor"/>',
        dot(306, 182), wire("M306 98V87 M306 27v-8m-8 0h16"),
        resistor(306, 57, 90), label(329, 52, "RD  2.5 kΩ"), label(277, 21, "+5 V", True),
        resistor(306, 228, 90), wire("M306 258v15m-8 0h16"), label(306, 301, "−5 V", True),
        label(324, 223, "Rₛ  100 Ω"), label(327, 168, "M1"), label(320, 191, "S"),
        wire("M306 111h186"), dot(306, 111), label(320, 100, "D"),
        dot(406, 111), wire("M406 111v43m-12 0h24m-24 7h24m-12 0v19"), ground(406, 180),
        label(424, 166, "1 nF"),
        # Ideal voltage follower with ground-referenced input/output.
        wire("M492 84v54l54-27z M546 111h18v69h44"),label(509, 117, "1", True),
        label(514, 61, "理想缓冲", True),
        # Equal series bias sources. Their midpoint is the driver output.
        dot(608, 180), wire("M608 180v-42m0-32V85h72 M608 180v45m0 32v18h72"),
        source(608, 122), source(608, 241),
        label(585, 156, "Vᵦ", True), label(585, 232, "Vᵦ", True),
        # Complementary emitter followers, common output at (714,180).
        wire("M680 66v39 M680 78l34-23V27m-8 0h16 M680 93l34 25v62"),
        '<path d="m708 115 -11 -3 5 -6z" fill="currentColor"/>',
        wire("M680 255v39 M680 267l34-25v-62 M680 284l34 22v21m-8 0h16"),
        '<path d="m690 260 5 -11 5 6z" fill="currentColor"/>',
        label(715, 17, "+5 V", True), label(714, 347, "−5 V", True),
        label(731, 83, "QN · NPN"), label(731, 283, "QP · PNP"),
        dot(714, 180), wire("M714 180h103v25"), resistor(817, 235, 90), ground(817, 265),
        label(786, 167, "输出 O"), label(796, 315, "Rʟ  8 Ω"),
    ]
    title = "共源电压级经缓冲、对称偏置和互补共集输出级驱动负载"
    return (f'<figure class="syn-chain example-schematic"><svg xmlns="http://www.w3.org/2000/svg" '
            f'viewBox="0 0 870 364" role="img" aria-label="{title}"><g fill="none" stroke="currentColor" '
            'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" font-size="15" '
            'font-family="sans-serif">' + ''.join(elements) + '</g></svg><figcaption>'
            '<b>整机原理图</b>　左侧 M1 负责反相电压放大；右侧两只管子的发射极相连，'
            '分别从正、负电源向 8 Ω 负载供电。两只 Vᵦ 偏置源正端均朝上，缓冲器电压增益为 1。'
            '同名电源轨相连，地为公共参考点。</figcaption></figure>')


TOPOLOGIES = [
    ("电压放大", "共射与共源", "F7-21", "F8-20", "在两张原图中从集电极或漏极找输出，再把输入提高一点，看负载电阻上的压降如何增大。"),
    ("低阻输入", "共基与共栅", "F7-23", "F8-23", "先圈出交流接地的基极或栅极。信号从发射极或源极进入，控制电压与输入的变化方向相反。"),
    ("输出跟随", "共集与共漏", "F7-24", "F8-22", "输出从发射极或源极引出。沿着负载返回地的导线，比较哪一端给负载提供电流。"),
]


def topology_gallery(ctx):
    controls = '<button type="button" data-pair="all" aria-pressed="true">全部六图</button>'
    panels = []
    for i, (action, title, bjt, mos, hint) in enumerate(TOPOLOGIES):
        controls += f'<button type="button" data-pair="{i}" aria-pressed="false">{action}</button>'
        art = ''.join(fig_html(ctx["figures"][k], ctx) for k in (bjt, mos))
        panels.append(f'<section data-topology="{i}"><h4>{title}</h4><p>{hint}</p><div class="syn-pair">{art}</div></section>')
    return ('<div class="syn-gallery"><div class="syn-picks no-print" role="group" aria-label="按放大任务对照">'
            + controls + '</div>' + ''.join(panels) + '</div>')


def source_drawer(title, figure_ids, ctx):
    art = ''.join(fig_html(ctx["figures"][key], ctx) for key in figure_ids)
    return f'<details class="syn-reference"><summary>{title}</summary><div class="dbody">{art}</div></details>'


def bench():
    return """
<section class="syn-bench" aria-label="整机交流测量台">
<h3>整机交流测量台</h3>
<div class="syn-controls no-print">
<label>信号频率 <output data-reading="frequency">1.00 kHz</output>
<input type="range" min="0" max="6" value="3" step="0.001" data-param="logHz" aria-label="信号频率，对数刻度"></label>
<label>输入峰值 <output data-reading="amplitude">100 mV</output>
<input type="range" min="10" max="120" value="100" step="1" data-param="mV" aria-label="输入峰值，毫伏"></label>
<label>负载电阻 <select data-param="ohms"><option value="8">8 Ω</option><option value="16">16 Ω</option><option value="32">32 Ω</option></select></label>
</div>
<div class="syn-picks no-print" role="group" aria-label="选择测量频点"><button data-at="low">测下限</button><button data-at="mid">测中频</button><button data-at="high">测上限</button><button data-at="reset">恢复初值</button></div>
<figure class="syn-plot"><svg viewBox="0 0 560 185" role="img" aria-label="整机电压增益幅频曲线，横轴为对数频率，纵轴为分贝"></svg><figcaption>实线为源到负载的增益，圆点标出所选频率。虚线是相对中频下降 3 dB 的位置。</figcaption></figure>
<dl class="syn-meters" aria-live="polite">
<div><dt>栅极峰值</dt><dd data-reading="gate">99.0 mV</dd></div>
<div><dt>漏极／负载峰值</dt><dd data-reading="load">0.707 V</dd></div>
<div><dt>负载电流峰值</dt><dd data-reading="current">88.4 mA</dd></div>
<div><dt>负载平均功率</dt><dd data-reading="power">31.2 mW</dd></div></dl>
<p class="syn-diagnosis" data-reading="diagnosis">1 kHz 在通带内，源电阻提供局部反馈，互补输出级近似电压跟随。</p>
</section>
"""


def assemble(body, sections, records, references, store, ctx):
    headings = [s for s in sections if s["level"] == 2]
    assert [r["section"] for r in records] == [s["id"] for s in headings]
    indexed = {r["section"]: r for r in records}
    for heading in headings:
        heading["focus"] = indexed[heading["id"]]["title"]

    def guide(m):
        row = indexed[m[1]]
        links = []
        for k in [row["id"], *row["refs"]]:
            links.append(f'<a href="#/formulas/{k}">{html.escape(references[k])}</a>')
        for page in row["pages"]:
            ch, number = page.split("/")
            links.append(f'<button type="button" data-page="{page}">第 {int(ch[2:])} 章 P{number}</button>')
        return (m[0] + '<aside class="section-guide" aria-label="本节核心公式索引"><div class="guide-head">'
                f'<b>核心公式索引</b><span>{row["title"]}</span></div><div class="guide-math">{store.add(row["tex"], True)}</div>'
                f'<p>{row["conditions"]}</p><div class="guide-links no-print">{"".join(links)}</div></aside>')

    body = re.sub(r'<h2 id="([^"]+)">.*?</h2>', guide, body, flags=re.S)
    blocks = {
        "chain": signal_chain(), "topologies": topology_gallery(ctx), "bench": bench(),
        "feedbackart": source_drawer("展开四种组态的实际电路与拆环图",
                                     ["F11-15", "F11-16", "F11-17", "F11-26"], ctx),
        "powerart": source_drawer("对照甲类恒流下拉、AB 热跟踪与限流保护电路",
                                  ["F12-02", "F12-14", "F12-15", "F12-16"], ctx),
    }
    for marker, block in blocks.items():
        body = body.replace("<p>{{" + marker + "}}</p>", block)
    # Shared lecture figures retain original-page controls but have distinct anchors when printing the whole book.
    return body.replace('id="fig-F', 'id="synthesis-fig-F')

