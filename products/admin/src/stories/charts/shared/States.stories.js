/** COMPONENTS / Charts / Shared Elements / States → DsChartState.vue */
import DsChartState from '../../../components/charts/DsChartState.vue'
import { DARK } from '../_shared.js'

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-states', title: 'Design System/Components/Charts/Shared Elements/States',
  component: DsChartState,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
When there's no data to draw, a chart is in one of four states: loading, error, empty or missing. Line, Area, Bar, Stacked Bar, Donut and Bar List all show them through this one component.

## Design
Each state is sized to the plot height, so the card doesn't jump when the data arrives.

Empty, missing and zero are three different facts and they're never folded into one another. Empty means there's nothing to plot, while missing means the period happened and the data didn't arrive.

| State | Means | Is **not** |
| --- | --- | --- |
| \`loading\` | Request in flight. Announced politely. | none |
| \`error\` | Request failed; optional **Retry** (\`@retry\`). | Empty. |
| \`empty\` | Nothing to plot: no categories or no series. | Zero. |
| \`missing\` | Categories exist; no value was reported for any of them. | Zero, and not Empty. |

Zero isn't a state at all, because zero is a measurement, so an all-zero dataset still draws the chart on its baseline and adds a note.

A chart works out its own state from its props, and it checks loading first, then error, then empty, then missing.

## Implementation
\`DsChartState.vue\` takes the props \`state\`, \`height\`, \`message\` and \`retryable\`, and its wrapper is a \`role="status"\` region with \`aria-live="polite"\`. Loading is a row of skeleton bars that pulse, though the pulse stops under \`prefers-reduced-motion: reduce\`. The component can also be used directly, if a custom visualization needs the same states.
`,
      },
    },
  },
  args: { state: 'empty', height: 220, message: '' },
  argTypes: { state: { control: 'inline-radio', options: ['loading', 'error', 'empty', 'missing'] } },
}

const one = (args) => ({ components: { DsChartState }, setup: () => ({ args }), template: `<div style="max-width:560px"><ds-chart-state v-bind="args" /></div>` })

export const Default = { render: (args) => one(args) }

export const AllStates = {
  name: 'All States',
  render: () => ({
    components: { DsChartState },
    template: `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(240px, 1fr)); gap:16px; max-width:1040px;">
        <ds-chart-state state="loading" :height="180" />
        <ds-chart-state state="error" :height="180" message="The service did not respond." />
        <ds-chart-state state="empty" :height="180" message="No bookings in this period." />
        <ds-chart-state state="missing" :height="180" message="Nothing was reported. This is not the same as zero." />
      </div>`,
  }),
}

export const Dark = { parameters: DARK, render: () => AllStates.render() }
