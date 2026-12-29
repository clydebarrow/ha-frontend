import type { HassConfig } from "home-assistant-js-websocket";
import type { TemplateResult } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, query, state } from "lit/decorators";
import { formatDateTimeWithSeconds } from "../../common/datetime/format_date_time";
import { consume } from "../../common/decorators/consume";
import { configContext, internationalizationContext } from "../../data/context";
import type { HomeAssistantInternationalization } from "../../types";
import {
  cursorTooltipPosition,
  WINDOW_MARGIN_PX,
} from "./chart-tooltip-position";
import type { ChartAxisPointer } from "./ha-chart-base";

const MAX_COLUMNS = 4;

/** One tooltip at the mouse with the values of all synced History charts */
@customElement("state-history-charts-tooltip")
export class StateHistoryChartsTooltip extends LitElement {
  /** Where the mouse is, hidden without it */
  @property({ attribute: false }) public pointer?: ChartAxisPointer;

  /** The values of each chart at the pointer's time */
  @property({ attribute: false }) public values: TemplateResult[] = [];

  @state()
  @consume({ context: internationalizationContext, subscribe: true })
  private _i18n!: HomeAssistantInternationalization;

  @state()
  @consume({
    context: configContext,
    subscribe: true,
    transform: ({ config }) => config,
  })
  private _hassConfig!: HassConfig;

  @query(".tooltip") private _tooltip?: HTMLElement;

  @query(".values") private _values?: HTMLElement;

  protected render() {
    if (!this.pointer || !this.values.length) {
      return nothing;
    }
    // A popover is drawn above everything, whatever the charts scroll in
    return html`<div class="tooltip" popover="manual" aria-hidden="true">
      <div>
        ${formatDateTimeWithSeconds(
          new Date(this.pointer.time),
          this._i18n.locale,
          this._hassConfig
        )}
      </div>
      <div class="values">
        ${this.values.map((values) => html`<div class="chart">${values}</div>`)}
      </div>
    </div>`;
  }

  // The size is only known once rendered
  protected updated() {
    const tooltip = this._tooltip;
    if (!tooltip || !this._values || !this.pointer) {
      return;
    }
    // Without popover support it is still fixed, only not above everything
    if ("showPopover" in tooltip && !tooltip.matches(":popover-open")) {
      tooltip.showPopover();
    }
    // Measured at the start, as the window's edge would make it narrower
    tooltip.style.left = "0";
    tooltip.style.top = "0";
    const { clientHeight } = document.documentElement;
    let columns = 1;
    this._values.style.columnCount = "1";
    while (
      columns < MAX_COLUMNS &&
      tooltip.scrollHeight > clientHeight - 2 * WINDOW_MARGIN_PX
    ) {
      columns++;
      this._values.style.columnCount = String(columns);
    }
    const [x, y] = cursorTooltipPosition(
      [this.pointer.clientX, this.pointer.clientY],
      tooltip,
      [tooltip.offsetWidth, tooltip.offsetHeight]
    );
    tooltip.style.left = `${x}px`;
    tooltip.style.top = `${y}px`;
  }

  static styles = css`
    .tooltip {
      position: fixed;
      inset: auto;
      margin: 0;
      box-sizing: border-box;
      width: max-content;
      max-width: calc(100vw - 2 * var(--ha-space-2));
      max-height: calc(
        var(--ha-dynamic-viewport-height) - 2 * var(--ha-space-2)
      );
      overflow: hidden;
      padding: var(--ha-space-2);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-border-radius-sm);
      box-shadow: var(--ha-box-shadow-m);
      background-color: var(--card-background-color);
      color: var(--primary-text-color);
      font-size: var(--ha-font-size-s);
      line-height: var(--ha-line-height-normal);
      direction: var(--direction);
      pointer-events: none;
    }
    .values {
      column-gap: var(--ha-space-4);
    }
    .chart {
      margin-top: var(--ha-space-1);
    }
    .chart > div {
      break-inside: avoid;
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "state-history-charts-tooltip": StateHistoryChartsTooltip;
  }
}
