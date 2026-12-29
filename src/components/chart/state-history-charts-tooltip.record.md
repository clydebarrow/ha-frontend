---
component: State history charts tooltip
element: state-history-charts-tooltip
code:
  - src/components/chart/state-history-charts-tooltip.ts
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

# State history charts tooltip

## 1. Requirements

### Purpose

`[open]`

### Scope

`[review]`

Built on `LitElement`. Part of `state-history-charts`, which gives it the pointer and the values. Not for use on its own.

### Out of scope

`[open]`

### Anatomy

`[review]`

1. **time**: the time at the cursor.
2. **values**: a block for each chart that has values at that time.

### Statements

**Function**

`[open]`

**Variants**

`[open]`

**States** `[review]`

- `state.1` Without a pointer or values, nothing is shown.

**Behaviour** `[review]`

- `behaviour.1` It sits beside the mouse and level with it, on the other side when it doesn't fit, and stays inside the window.
- `behaviour.2` It is drawn above everything else on the page.
- `behaviour.3` When it is taller than the window, the values are split into columns. What still doesn't fit is cut off.
- `behaviour.4` It ignores the mouse.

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

A `LitElement` with a manual popover, which is measured and placed after each render.

## 4. Usage

`[open]`

## 5. Decision log

| Date | Decision | Reason | By  |
| ---- | -------- | ------ | --- |
