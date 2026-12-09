/** COMPONENTS / Charts / Shared Elements / Tooltip → DsChartTooltip.vue */
import DsChartTooltip from '../../../components/charts/DsChartTooltip.vue'
import DsLineChart from '../../../components/charts/DsLineChart.vue'
import DsChartCard from '../../../components/charts/DsChartCard.vue'
import { DARK } from '../_shared.js'
import { CHECKINS_MISSING } from '../fixtures/chartFixtures.js'

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-tooltip', title: 'Design System/Components/Charts/Shared Elements/Tooltip',
  component: DsChartTooltip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
Hover a line, area, bar, stacked bar or donut chart and this is the tooltip that comes up. It's also what shows when someone walks through the points from the keyboard.

## Design
The tooltip is an HTML element and isn't painted onto the canvas. That's what lets it use the design system tokens and match the theme of the chart it's attached to.

It sits at \`position: fixed\`, measured against the viewport, so a card that has \`overflow: hidden\` can't cut it off. Get near the right edge and it flips round to the left side of the pointer, and it clamps itself as well so it doesn't leave the screen.

Inside, there's one row per visible series for the point being hovered. A missing value says "No data" in muted italics (it's never written as 0). Stacked percentage bars put the raw value next to the share.

## Implementation
The file is \`DsChartTooltip.vue\` and the props are \`title\`, \`rows\`, \`x\`, \`y\`, \`visible\` and \`inline\`. Setting \`inline\` drops the tooltip into normal flow, which is how this page shows it. Inside a chart the chart does the positioning. The element is a \`role="status"\` region with \`aria-live="polite"\`.
`,
      },
    },
  },
  args: {
    inline: true,
    visible: true,
    title: 'Thu, Sep 10, 2026',
    rows: [
      { key: 'cur', label: 'Check-ins', color: 'chart-1', value: '166' },
      { key: 'prev', label: 'Same day, 2025', color: 'comparison', dashed: true, value: '145' },
    ],
  },
}

export const Default = {
  render: (args) => ({ components: { DsChartTooltip }, setup: () => ({ args }), template: `<ds-chart-tooltip v-bind="args" />` }),
}

export const WithMissingValue = {
  name: 'With Missing Value',
  args: {
    rows: [
      { key: 'cur', label: 'Check-ins', color: 'chart-1', missing: true },
      { key: 'prev', label: 'Same day, 2025', color: 'comparison', dashed: true, value: '145' },
    ],
  },
  render: (args) => Default.render(args),
}

export const WithShareDetail = {
  name: 'With Share Detail',
  args: {
    title: 'Cascade Premier Cup',
    rows: [
      { key: 'c', label: 'Confirmed', color: 'chart-1', value: '82.2%', detail: '412' },
      { key: 'p', label: 'Pending', color: 'chart-2', value: '11.6%', detail: '58' },
      { key: 'x', label: 'Cancelled', color: 'chart-3', value: '6.2%', detail: '31' },
    ],
  },
  render: (args) => Default.render(args),
}

/** Live: hover the chart, or Tab to it and press the Right arrow key. The card
 *  sits in a right-aligned wrapper with overflow hidden, and the tooltip still
 *  shows in full. */
export const InChart = {
  name: 'In Chart (hover)',
  render: () => ({
    components: { DsLineChart, DsChartCard },
    setup: () => ({ data: CHECKINS_MISSING }),
    template: `
      <div style="max-width:620px; margin-left:auto; overflow:hidden;">
        <ds-chart-card title="Check-ins" subtitle="Synthetic · gaps are missing data">
          <ds-line-chart :labels="data.labels" :series="data.series" label-format="day" :height="220" />
        </ds-chart-card>
      </div>`,
  }),
}

export const Dark = { parameters: DARK, render: (args) => Default.render(args) }
