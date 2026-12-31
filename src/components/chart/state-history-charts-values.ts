import type { HassConfig } from "home-assistant-js-websocket";
import type { PropertyValues } from "lit";
import { css, html, LitElement, nothing } from "lit";
import { customElement, property, state } from "lit/decorators";
import { formatDateTimeWithSeconds } from "../../common/datetime/format_date_time";
import { consume } from "../../common/decorators/consume";
import { configContext, internationalizationContext } from "../../data/context";
import { haStyleScrollbar } from "../../resources/styles";
import type { HomeAssistantInternationalization } from "../../types";
import "../ha-card";
import "./ha-chart-tooltip-marker";

export interface HistoryChartValue {
  name?: string;
  /** Formatted, with its unit */
  value: string;
  color: string;
  /** Whether the value comes from history or statistics */
  source?: string;
}

/** A card with the values of all synced History charts at the cursor */
@customElement("state-history-charts-values")
export class StateHistoryChartsValues extends LitElement {
  /** The time at the cursor, the card is hidden without it */
  @property({ attribute: false }) public time?: number;

  /** The values at that time, grouped by chart */
  @property({ attribute: false }) public values: HistoryChartValue[][] = [];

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

  @state() private _hovered = false;

  private _shown?: { time: number; values: HistoryChartValue[][] };

  public disconnectedCallback() {
    super.disconnectedCallback();
    this._hovered = false;
  }

  protected willUpdate(changedProps: PropertyValues<this>) {
    super.willUpdate(changedProps);
    if (this.time !== undefined && this.values.length) {
      this._shown = { time: this.time, values: this.values };
    } else if (this.time !== undefined || !this._hovered) {
      this._shown = undefined;
      // The card is removed, so the mouse can't leave it
      this._hovered = false;
    }
  }

  protected render() {
    if (!this._shown) {
      return nothing;
    }
    return html`<ha-card
      aria-hidden="true"
      @pointerenter=${this._pointerEntered}
      @pointerleave=${this._pointerLeft}
    >
      <div class="time">
        ${formatDateTimeWithSeconds(
          new Date(this._shown.time),
          this._i18n.locale,
          this._hassConfig
        )}
      </div>
      <div class="scroller ha-scrollbar">
        <div class="charts">
          ${this._shown.values.map(
            (values) =>
              html`<div class="chart">
                ${values.map(
                  ({ name, value, color, source }) =>
                    html`<div class="row">
                      <div class="name">
                        <ha-chart-tooltip-marker
                          .color=${color}
                        ></ha-chart-tooltip-marker>
                        ${name}
                        ${
                          source
                            ? html`<div class="source">${source}</div>`
                            : nothing
                        }
                      </div>
                      <div class="value">${value}</div>
                    </div>`
                )}
              </div>`
          )}
        </div>
      </div>
    </ha-card>`;
  }

  private _pointerEntered() {
    this._hovered = true;
  }

  private _pointerLeft() {
    this._hovered = false;
  }

  static styles = [
    haStyleScrollbar,
    css`
      :host {
        display: block;
      }
      ha-card {
        box-sizing: border-box;
        padding: var(--ha-space-3) var(--ha-space-4) var(--ha-space-1);
        font-size: var(--ha-font-size-s);
        line-height: var(--ha-line-height-normal);
        direction: var(--direction);
        --ha-card-box-shadow: var(--ha-box-shadow-l);
      }
      .time {
        margin-bottom: var(--ha-space-1);
        color: var(--secondary-text-color);
      }
      .scroller {
        max-height: calc(var(--ha-dynamic-viewport-height) * 0.3);
        overflow-y: auto;
      }
      .charts {
        columns: 220px;
        column-gap: var(--ha-space-6);
      }
      .chart {
        padding-bottom: var(--ha-space-2);
      }
      .row {
        display: flex;
        align-items: baseline;
        break-inside: avoid;
      }
      .name {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .source {
        color: var(--secondary-text-color);
      }
      .value {
        margin-inline-start: var(--ha-space-2);
        max-width: 60%;
        overflow-wrap: anywhere;
        text-align: end;
        font-weight: var(--ha-font-weight-medium);
        font-variant-numeric: tabular-nums;
      }
    `,
  ];
}

declare global {
  interface HTMLElementTagNameMap {
    "state-history-charts-values": StateHistoryChartsValues;
  }
}
