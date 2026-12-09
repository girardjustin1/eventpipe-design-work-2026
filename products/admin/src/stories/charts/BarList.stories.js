/** COMPONENTS / Charts / Bar List → DsBarList.vue
 *  All data is SYNTHETIC (inline below), with fixed values. */
import DsBarList from '../../components/charts/DsBarList.vue'
import DsChartCard from '../../components/charts/DsChartCard.vue'
import { VALUE_FORMATS } from '../../components/charts/chartFormat.js'
import { frame, mobileFrame, DARK, LIGHT } from './_shared.js'

/** Room nights by hotel, September 2026 — seven hotels, so Default shows the
 *  top five and the other two still count toward "share". */
const HOTELS = [
  { key: 'hyatt', label: 'Hyatt Regency Seattle', value: 1284 },
  { key: 'marriott', label: 'Marriott Tempe at The Buttes', value: 1127 },
  { key: 'omni', label: 'Omni Tempe Hotel at ASU', value: 842 },
  { key: 'westin', label: 'The Westin Seattle', value: 516 },
  { key: 'sheraton', label: 'Sheraton Grand Phoenix', value: 377 },
  { key: 'hilton', label: 'Hilton Garden Inn Tempe', value: 204 },
  { key: 'kimpton', label: 'Kimpton Palladian Hotel', value: 96 },
]

/** Gross volume by customer — currency, with a sublabel. */
const CUSTOMERS = [
  { key: 'ef', label: 'Elena Fischer', sublabel: '14 payments', value: 18420.5 },
  { key: 'nk', label: 'Noah Klein', sublabel: '11 payments', value: 15206.0 },
  { key: 'ja', label: 'Jordan Alvarez', sublabel: '12 payments', value: 12988.75 },
  { key: 'hr', label: 'Hannah Reyes', sublabel: '9 payments', value: 9730.0 },
  { key: 'mw', label: 'Marcus Webb', sublabel: '6 payments', value: 7815.4 },
]

/** One channel reported nothing (null), one reported zero — two different facts. */
const MISSING_ZERO = [
  { key: 'web', label: 'Booking site', value: 842 },
  { key: 'agent', label: 'Agent-assisted', value: 311 },
  { key: 'group', label: 'Group block', value: 0 },
  { key: 'api', label: 'Partner API', value: null },
]

export default {
  id: 'eventpipe-admin-components-charts-bar-list', title: 'Design System/Components/Charts/Bar List',
  component: DsBarList,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A bar list is the ranked "top N" kind of breakdown, for hotels, customers, payment methods and so on. Every row has a thin bar, then the label, then the value, right-aligned.

## Design
It isn't a canvas. It's HTML, an actual \`<ul>\` with \`<li>\` rows, and each row reads in order as label, sublabel, value, share. So there's no hidden data table behind it. The bars themselves are \`aria-hidden\`, because every number they stand for is already there in the text.

Leaving the axis out was deliberate. A bar is only as long as its value is relative to the largest value on show, so the longest bar fills the track.

Share isn't worked out from the rows on show. It's worked out against the total of all reported items, so a "Top 5" never quietly re-bases to 100%.

Zero and missing don't look the same. A zero row still has its empty track and reads 0 or $0.00. A missing row loses the track and gets a dash where the value would go, and there's a note under the list to say the dash isn't zero.

## Rules
- The question it answers is "which ones, and how much?", for one measure across many named items with long labels.
- It belongs inside a card next to other breakdowns, where an axis and gridlines would be noise.
- If categories need comparing against a shared, labeled axis, that's a horizontal **Bar** chart.
- Two to five parts of a whole is a **Donut**, and a long list of exact values is a **Table**.

## Props
| Prop | Type | Notes |
| --- | --- | --- |
| \`items\` | \`{ key, label, value, sublabel?, href? }[]\` | Non-negative values. \`null\` is missing: a dash and no bar. \`href\` makes the label a link. |
| \`valueFormat\` / \`currency\` | | Formats through \`chartFormat.js\`, as the charts do. |
| \`max\` | \`number\` | Rows shown (default 5). |
| \`showShare\` | \`boolean\` | Appends each row's % of the total of **all** reported items, not only the rows shown. |
| \`sort\` | \`desc · asc · none\` | Default \`desc\`. With \`desc\` or \`asc\`, missing rows go last. \`none\` keeps the order given. |
| \`loading\` / \`error\` / \`emptyText\` / \`ariaLabel\` | | State props and the list's \`aria-label\`. The error state emits \`retry\`. |

## Implementation
The component is \`DsBarList.vue\`. Rank, bar length and share are worked out in \`barList.js\`, and that file has unit tests. The bars are drawn in \`--ds-color-chart-1\` on a \`--ds-color-chart-track\` track, and both tokens have dark values.

The Payments Dashboard page in this Storybook uses three bar lists. The numbers on this page are sample data and they're written inline in the story file.

\`\`\`html
<ds-bar-list :items="hotels" value-format="currency" :max="5" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    valueFormat: { control: 'select', options: VALUE_FORMATS },
    sort: { control: 'inline-radio', options: ['desc', 'asc', 'none'] },
    max: { control: { type: 'number', min: 1, max: 10 } },
    showShare: { control: 'boolean' },
    loading: { control: 'boolean' },
    error: { control: 'text' },
    items: { control: false },
  },
  args: {
    items: HOTELS,
    valueFormat: 'number',
    currency: 'USD',
    max: 5,
    showShare: false,
    sort: 'desc',
    loading: false,
    error: '',
    emptyText: 'No data for this period',
  },
}

const bound = (args, width = 560) => ({ components: { DsBarList }, setup: () => ({ args }), template: frame(`<ds-bar-list v-bind="args" />`, width) })

export const Default = { render: (args) => bound(args) }

/** Share is of all seven hotels, so the top five sum to less than 100%. */
export const WithShare = { name: 'With share %', args: { showShare: true }, render: (args) => bound(args) }

export const Currency = {
  args: { items: CUSTOMERS, valueFormat: 'currency' },
  render: (args) => bound(args),
}

/** "Group block" reported zero (empty track, 0). "Partner API" reported
 *  nothing (no track, a dash for the value) and sorts last. */
export const MissingAndZero = {
  name: 'Missing and zero',
  args: { items: MISSING_ZERO, showShare: true },
  render: (args) => bound(args),
}

export const Loading = { args: { loading: true }, render: (args) => bound(args) }

export const Empty = { args: { items: [] }, render: (args) => bound(args) }

export const ErrorState = { name: 'Error', args: { error: 'Hotel totals are unavailable (synthetic error).' }, render: (args) => bound(args) }

export const Mobile = {
  render: () => ({
    components: { DsBarList, DsChartCard },
    setup: () => ({ items: CUSTOMERS }),
    template: mobileFrame(`
      <ds-chart-card title="Top customers" subtitle="Synthetic">
        <ds-bar-list :items="items" value-format="currency" />
      </ds-chart-card>`),
  }),
}

const cardStory = {
  components: { DsBarList, DsChartCard },
  setup: () => ({ items: CUSTOMERS }),
  template: frame(`
    <ds-chart-card title="Top customers" subtitle="September 2026 · synthetic">
      <ds-bar-list :items="items" value-format="currency" show-share />
    </ds-chart-card>`, 560),
}
export const Light = { parameters: LIGHT, render: () => cardStory }
export const Dark = { parameters: DARK, render: () => cardStory }
