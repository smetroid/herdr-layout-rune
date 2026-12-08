// Rune strip: every space as a chip, then every agent as a tile. One row, 40px.

import { View, div, svg, image } from "gpui-kit";
import { h_flex } from "gpui-base";
import { spaces, agents, run, theme, setAgentOrder } from "herdr";

const C = { chip: "#252628", on: "#34373c", onEdge: "#4a4d53", hover: "#ffffff0d", text: "#e8e9eb", dim: "#8b8f95", line: "#25282c" };

function dot(t, status, ring) {
  const c = status && status !== "idle" ? t[status] : null;
  return c ? div().flex_none().w(9).h(9).rounded_full().border_2().border_color(ring).bg(c) : null;
}

function glyph(g) {
  if (!g?.icon) return div().w(15).h(15).flex_none();
  return g.tint ? svg(g.icon).size(15).flex_none().text_color(g.color ?? C.text) : image(g.icon).w(15).h(15).flex_none();
}

export default class RuneStrip extends View {
  render() {
    const t = theme();
    const all = spaces();
    const list = agents();
    setAgentOrder(list.map((a) => a.address));

    const spaceChip = (s) =>
      h_flex()
        .id(`rs-${s.id}`)
        .flex_none()
        .h(28)
        .px(11)
        .gap(7)
        .items_center()
        .rounded_full()
        .border_1()
        .text_size(13)
        .cursor_pointer()
        .when(s.active, (el) => el.bg(C.on).border_color(C.onEdge).text_color(C.text))
        .when(!s.active, (el) => el.border_color("#00000000").text_color(C.dim).hover((x) => x.bg(C.hover).text_color(C.text)))
        .on_click(() => run("space.select", { id: s.id }))
        .child(div().max_w(150).truncate().child(s.name))
        .children([dot(t, s.status, s.active ? C.on : "#131619")].filter(Boolean));

    const agentTile = (a) =>
      h_flex()
        .id(`ra-${a.address}`)
        .flex_none()
        .h(28)
        .pl(8)
        .pr(11)
        .gap(7)
        .items_center()
        .rounded(9)
        .border_1()
        .text_size(12)
        .cursor_pointer()
        .bg(C.chip)
        .when(a.focused, (el) => el.border_color(C.onEdge))
        .when(!a.focused, (el) => el.border_color("#00000000").hover((x) => x.bg(C.on)))
        .on_click(() => run("agent.focus", { terminal: a.address }))
        .child(glyph(a.program))
        .child(div().max_w(120).truncate().text_color(C.text).child(a.program.name))
        .child(div().max_w(110).truncate().text_color(C.dim).child(a.space_name))
        .children([dot(t, a.status, C.chip)].filter(Boolean));

    return h_flex()
      .size_full()
      .px(4)
      .gap(6)
      .items_center()
      .overflow_x_scroll()
      .children(all.map(spaceChip))
      .child(
        div().id("rs-new").flex_none().h(28).w(28).rounded_full().flex().items_center().justify_center().text_color(C.dim)
          .cursor_pointer().hover((x) => x.bg(C.hover).text_color(C.text)).on_click(() => run("space.new")).child("+"),
      )
      .when(list.length > 0, (el) => el.child(div().flex_none().w(1).h(18).mx(6).bg(C.line)))
      .children(list.map(agentTile));
  }
}
