/** COMPONENTS / Charts / Shared Elements / Header → DsChartHeader.vue */
import { ref } from 'vue'
import DsChartHeader from '../../../components/charts/DsChartHeader.vue'
import DsChoiceChips from '../../../components/DsChoiceChips.vue'

export default {
  id: 'eventpipe-admin-components-charts-shared-elements-header', title: 'Design System/Components/Charts/Shared Elements/Header',
  component: DsChartHeader,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
The header holds a chart's title, an optional subtitle, and one row of actions on the right, which is where filters and the Chart Card's View more button go.

## Design
Filters live in that one row above the plot, so they aren't scattered around it.

When the width gets narrow the actions wrap under the title. The title block only has a small flex basis, 64 px, and that keeps a card's controls on the title row whenever they fit, so they don't drop under a short title in a narrow card.

\`level\` sets the heading element, anywhere from \`h2\` to \`h4\`, so the card can fit the page outline.

## Implementation
\`DsChartHeader.vue\` has the props \`title\`, \`subtitle\` and \`level\` (default 3), plus an \`#actions\` slot. In this Storybook only **Chart Card** uses it, but it doesn't depend on the card, so it can also sit by itself above a chart in some other container.
`,
      },
    },
  },
  args: { title: 'Booking revenue', subtitle: 'Last 12 months · USD · synthetic', level: 3 },
  argTypes: { level: { control: 'inline-radio', options: [2, 3, 4] } },
}

export const Default = {
  render: (args) => ({ components: { DsChartHeader }, setup: () => ({ args }), template: `<div style="max-width:760px"><ds-chart-header v-bind="args" /></div>` }),
}

export const WithActions = {
  name: 'With Actions',
  render: (args) => ({
    components: { DsChartHeader, DsChoiceChips },
    setup: () => ({ args, period: ref('12m'), options: [{ value: '30d', label: '30 days' }, { value: '12m', label: '12 months' }] }),
    template: `
      <div style="max-width:760px">
        <ds-chart-header v-bind="args">
          <template #actions><ds-choice-chips v-model="period" :options="options" :multiple="false" /></template>
        </ds-chart-header>
      </div>`,
  }),
}

export const Narrow = {
  render: (args) => ({
    components: { DsChartHeader },
    setup: () => ({ args }),
    template: `
      <div style="width:320px">
        <ds-chart-header v-bind="args">
          <template #actions><q-select :model-value="'Last 12 months'" :options="['Last 12 months']" outlined dense style="min-width:170px" aria-label="Period" /></template>
        </ds-chart-header>
      </div>`,
  }),
}
