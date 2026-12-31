---
component: State history charts values
element: state-history-charts-values
code:
  - src/components/chart/state-history-charts-values.ts
figma: "[open]"
related:
  - src/components/chart/state-history-charts.record.md
  - src/components/chart/ha-chart-tooltip-marker.record.md
lifecycle: built
status:
  requirements: stub
  design: stub
  implementation: stub
  usage: stub
editors: []
---

# State history charts values

## 1. Requirements

### Purpose

`[open]`

### Scope

`[review]`

Built on `LitElement`. Shows the values that `state-history-charts` reports for its synced charts. The page places it, like the zoom bar on the History page.

### Out of scope

`[open]`

### Anatomy

`[review]`

1. **time**: the time at the cursor.
2. **values**: a row for each series or timeline entity, with its color, name and value, grouped by chart.

### Statements

**Function**

`[open]`

**Variants**

`[open]`

**States** `[review]`

- `state.1` Without a time or values, nothing is shown.

**Behaviour** `[open]`

- `behaviour.1` The rows fill as many columns as fit the width.
- `behaviour.2` It has a maximum height, and the values scroll when they don't fit.
- `behaviour.3` It stays open with the last values while the mouse is over it, so they can be scrolled.

**Content**

`[open]`

**Accessibility** `[review]`

- `accessibility.1` Hidden from assistive technology, as it follows the mouse. The keyboard opens each chart's own tooltip.

**Integration**

`[open]`

### Ruled out

`[open]`

## 2. Design

`[open]`

## 3. Implementation

`[review]`

A `LitElement` that renders an `ha-card` with a CSS multi-column list.

## 4. Usage

`[open]`

## 5. Decision log

| Date | Decision | Reason | By  |
| ---- | -------- | ------ | --- |
