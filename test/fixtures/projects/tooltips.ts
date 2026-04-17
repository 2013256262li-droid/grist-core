import { descriptionInfoTooltip, hoverTooltip, overflowTooltip, tooltipCloseButton, withInfoTooltip } from "app/client/ui/tooltips";
import { testId } from "app/client/ui2018/cssVars";
import { initGristStyles } from "test/fixtures/projects/helpers/gristStyles";
import { withLocale } from "test/fixtures/projects/helpers/withLocale";

import { dom, observable, styled } from "grainjs";

function setupTest() {
  const showTriggerObs = observable(true);
  return cssTestBox(
    cssSection("= Overflow Tooltip Tests (for table cells)"),
    cssRow(
      cssCell(
        "Short text",
        overflowTooltip(),
        testId("overflow-short"),
      ),
      cssLabel("Short text (no tooltip)"),
    ),
    cssRow(
      cssCell(
        "This is a very long text that should overflow the cell boundary and show a tooltip on hover after 600ms",
        overflowTooltip(),
        testId("overflow-long"),
      ),
      cssLabel("Long text (hover to see tooltip)"),
    ),
    cssRow(
      cssCell(
        "Long text with closeOnMousedown: Click me while tooltip is showing",
        overflowTooltip({ openDelay: 100 }),
        dom.on("click", () => alert("Click received - tooltip did not interfere!")),
        testId("overflow-mousedown"),
      ),
      cssLabel("Click to verify tooltip doesn't block click"),
    ),
    cssRow(
      cssMultiLineCell(
        "Line 1\nLine 2\nLine 3\nLine 4\nLine 5 - This cell has vertical overflow",
        overflowTooltip(),
        testId("overflow-vertical"),
      ),
      cssLabel("Vertical overflow (limited height)"),
    ),
    cssSection("= Original Tooltip Tests"),
    cssTrigger("Plain hover", hoverTooltip("Tooltip1"),
      testId("plain"),
    ),
    cssTrigger("Click and Expire", hoverTooltip(() => "Tooltip2", { openOnClick: true, timeoutMs: 1000 }),
      testId("fancy"),
    ),
    cssTrigger("Closable", hoverTooltip(ctl => cssTip("Tooltip3", tooltipCloseButton(ctl))),
      testId("closable"),
    ),
    cssRow(
      dom.maybe(showTriggerObs, () => (
        cssTrigger("Close on disposed", hoverTooltip("Tooltip6", { closeDelay: 2000, openDelay: 500 }),
          dom("button", dom.on("click", () => showTriggerObs.set(false)), "Hide"),
          testId("dispose"))
      )),
      cssLabel(
        dom(
          "input",
          { type: "checkbox" }, dom.prop("checked", showTriggerObs),
          dom.on("change", (_ev, elem) => showTriggerObs.set(elem.checked)),
        ),
        "Show trigger",
      ),
    ),
    cssRow(
      cssTrigger("Added to a key", hoverTooltip("Tooltip4", { key: "key" }),
        testId("with-key")),
      cssTrigger("Added to same key", hoverTooltip("Tooltip5", { key: "key" }),
        testId("with-same-key")),
    ),
    withInfoTooltip(cssTrigger("Info (Click)"), "selectBy", { domArgs: [testId("info-click")] }),
    withInfoTooltip(cssTrigger("Info (Hover)"), "uuid", {
      variant: "hover",
      domArgs: [testId("info-hover")],
    }),
    cssTrigger("Close on Click", hoverTooltip("Tooltip9", { closeOnClick: true }),
      testId("close-on-click"),
    ),
    cssTrigger("Info tooltip",
      (el) => {
        return descriptionInfoTooltip(
          "Multi line text\nAnd a https://link.to/page.html?with=filter in it",
          "prefix");
      },
      testId("visible"),
    ),
    cssTrigger("None", testId("none")),
  );
}

const cssTestBox = styled("div", `
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  margin: 40px;
  max-height: 90vh;
`);

const cssSection = styled("div", `
  font-weight: bold;
  font-size: 1.2em;
  margin: 20px 0 10px 16px;
  color: #333;
  border-bottom: 2px solid #ddd;
  padding-bottom: 5px;
  width: fit-content;
`);

const cssTrigger = styled("div", `
  background-color: lightgrey;
  border-radius: 4px;
  width: 200px;
  padding: 8px 16px;
  margin: 16px;
`);

const cssTip = styled("div", `
  display: flex;
  align-items: center;
  gap: 8px;
`);

const cssRow = styled("div", `
  display: flex;
  flex-direction: row;
  height: 70px;
  align-items: center;
`);

const cssLabel = styled("label", `
  margin-left: 16px;
  font-size: 0.9em;
  color: #666;
`);

const cssCell = styled("div", `
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
  padding: 4px 8px;
  margin: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: pointer;
  &:hover {
    background-color: #f8f8f8;
  }
`);

const cssMultiLineCell = styled("div", `
  background-color: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 200px;
  padding: 4px 8px;
  margin: 16px;
  overflow: hidden;
  max-height: 60px;
  line-height: 18px;
  white-space: pre-wrap;
  cursor: pointer;
  &:hover {
    background-color: #f8f8f8;
  }
`);

initGristStyles();
void withLocale(() => dom.update(document.body, setupTest()));
