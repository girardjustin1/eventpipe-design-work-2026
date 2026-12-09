/** COMPONENTS / Charts / Shared Elements / Legend → DsChartLegend.vue */
import { ref } from 'vue'
import DsChartLegend from '../../../components/charts/DsChartLegend.vue'
import { DARK } from '../_shared.js'

const ITEMS = [
  { key: 'direct', label: 'Direct booking site', color: 'chart-1' },
  { key: 'group', label: 'Group blocks', color: 'chart-2' },
  { key: 'partner', label: 'Partner referrals', color: 'chart-3' },
  { key: 'phone', label: 'Phone', color: 'chart-4' },
  { key: 'walkin', label: 'Walk-in', color: 'chart-5' },
  { key: 'prev', label: 'Previous period', color: 'comparison', dashed: true },
]

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-legend', title: 'Design System/Components/Charts/Shared Elements/Legend',
  component: DsChartLegend,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The legend names each series next to a swatch of its color. The line, area, bar, stacked bar and donut charts all draw theirs with this one component.

## Design
It's HTML, and the swatches paint straight from the chart color tokens, so the legend follows the theme with nothing to resolve. Label text stays in the text colors and never takes the series color, because the swatch is what carries identity.

There are two modes. On the axis charts each item is a real toggle button with \`aria-pressed\`, so a series can be hidden from the keyboard, and a hidden item shows a hollow swatch and a struck-through label. On the donut it's a plain list, with a value and a share beside each label.

A dashed swatch marks the comparison series, the previous period, to match its dashed line.

The **Default** example also shows the categorical order: slots 1 to 5 in a fixed order, then the neutral comparison color.

## Implementation
\`DsChartLegend.vue\`. The props are \`items\`, \`hidden\`, \`interactive\` (on by default) and \`layout\`, which is \`row\` or \`column\`. It emits \`toggle\` with the item's key. The **Data Table** reuses it for its show and hide column toggles.
`,
      },
    },
  },
  args: { items: ITEMS, hidden: [], interactive: true, layout: 'row' },
  argTypes: { layout: { control: 'inline-radio', options: ['row', 'column'] } },
}

export const Default = {
  render: (args) => ({
    components: { DsChartLegend },
    setup() {
      const hidden = ref([...args.hidden])
      const toggle = (k) => { hidden.value = hidden.value.includes(k) ? hidden.value.filter((x) => x !== k) : [...hidden.value, k] }
      return { args, hidden, toggle }
    },
    template: `<div style="max-width:720px"><ds-chart-legend v-bind="args" :hidden="hidden" @toggle="toggle" /></div>`,
  }),
}

export const WithHiddenSeries = {
  name: 'With Hidden Series',
  args: { hidden: ['group', 'phone'] },
  render: (args) => Default.render(args),
}

export const StaticWithValues = {
  name: 'Static with Values',
  args: {
    interactive: false,
    layout: 'column',
    items: [
      { key: 'direct', label: 'Direct booking site', color: 'chart-1', value: '1,840', detail: '45.1%' },
      { key: 'group', label: 'Group blocks', color: 'chart-2', value: '1,320', detail: '32.4%' },
      { key: 'partner', label: 'Partner referrals', color: 'chart-3', value: '640', detail: '15.7%' },
      { key: 'phone', label: 'Phone', color: 'chart-4', value: '280', detail: '6.9%' },
    ],
  },
  render: (args) => ({ components: { DsChartLegend }, setup: () => ({ args }), template: `<div style="max-width:340px"><ds-chart-legend v-bind="args" /></div>` }),
}

export const Dark = { parameters: DARK, render: (args) => Default.render(args) }
