/** INPUTS / Date Range Picker → DsDateRangePicker (QBtn + QMenu + custom calendar) */
import { ref, computed } from 'vue'
import DsDateRangePicker from '../../components/DsDateRangePicker.vue'
import { DEFAULT_PRESETS, formatRange } from '../../components/dateRangeMath.js'

/* Every story pins "today" so the calendar, the presets and the screenshots
   are identical on every run, whatever the real date is. */
const TODAY = '2026-09-29'

export default {
  id: 'eventpipe-admin-components-forms-date-range-picker', title: 'Design System/Components/Forms/Date Range Picker',
  component: DsDateRangePicker,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The date range picker sets the reporting period for a screen. In this Storybook it's on the Payments Dashboard, Transactions, Disputes and Customers screens.

## Design
The popover edits a draft, and nothing is emitted until **Apply**. That way a report filtered by the picker recalculates once per decision, not once per click. **Cancel**, Escape or a click outside throws the draft away, and the next open starts again from the applied range.

The trigger is an outlined button that shows the applied range ("Sep 22, 2026 – Sep 29, 2026"). It opens a popover with a preset rail, two months side by side, typed start and end inputs, and **Cancel** and **Apply**. At 760 px and under there's one month, and the presets turn into a row that scrolls sideways.

**Selecting.** Click a start day, then an end day. A click before the start begins again, and hovering previews the range that's pending. A single day is a valid range, so Apply with only a start picks that one day.

**Presets.** There are nine: Today, Yesterday, This week, Last week, This month, Last month, This year, Last year and All time. Weeks start on Sunday.

A "This" preset runs from the start of the period to today, because a ledger has nothing in the future and a range that ended on a future Saturday would make every total look short. A "Last" preset is the whole previous period.

All time runs from \`min\` to today, and it's left out when there's no \`min\`. A hand-picked range that equals a preset lights that preset up.

**Typed dates.** The format is "M / D / YYYY", and the inputs stay in step with the calendar in both directions. A date goes onto the calendar as soon as it parses. An invalid or out-of-bounds date is flagged on blur and it's never applied.

**Bounds.** Days outside \`min\` and \`max\` are drawn disabled. They can't be picked, typed or reached by a preset.

## Rules
- Use it to filter a report, a ledger or a chart by a period.
- A single date, like a due date or a birthday, is **Input Date**.
- Stay dates in a booking search are a **Date Picker**, which is a QDate range in a field.
- Pin \`today\` in stories and tests, so the calendar and the presets come out the same on every run.

## Props
| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| \`v-model\` | \`{ start, end, preset? }\` | \`null\` | ISO \`YYYY-MM-DD\` strings; emitted on Apply only |
| \`today\` | ISO string | real today | pin it in stories and tests |
| \`min\` / \`max\` | ISO string | \`null\` | selectable bounds; \`min\` is the floor of All time |
| \`presets\` | array | all nine | keys (\`'thisMonth'\`) or \`{ key, label, range }\` |
| \`label\` | string | \`'Date range'\` | the dialog's accessible name |
| \`placeholder\` | string | \`'Select dates'\` | trigger text with nothing applied |
| \`align\` | \`left\` \\| \`right\` | \`left\` | which trigger edge the popover lines up with |
| \`inline\` | boolean | \`false\` | render the panel in place, no trigger |
| \`default-open\` | boolean | \`false\` | open on mount |
| \`disable\` | boolean | \`false\` | disables the trigger |

Events: \`update:modelValue\`, \`apply(value)\`, \`cancel\`. The component also exposes \`open()\` and \`close()\`.

## Implementation
The trigger is \`QBtn outline\`, the popover is \`QMenu\` and the typed inputs are \`QInput outlined dense\`. The calendar is custom, because QDate draws one month and can't draw a band that spans a row.

The date math lives in \`dateRangeMath.js\`, apart from the component, so the preset boundaries can be unit-tested without mounting anything. Every date is an ISO string and the arithmetic runs on UTC midnights, so a timezone or a daylight-saving change can't shift a day.

\`\`\`html
<ds-date-range-picker v-model="range" today="2026-09-29" min="2026-01-01" max="2026-09-29" />
<!-- range = { start: '2026-09-01', end: '2026-09-29', preset: 'thisMonth' } -->
\`\`\`

**Keyboard and markup.**
- The popover is a \`role="dialog"\` named by \`label\`. The trigger has \`aria-haspopup="dialog"\` and \`aria-expanded\`, and focus goes back to it on close.
- Each month is a \`role="grid"\`, and its day cells are buttons named with the full date ("Tuesday, September 29, 2026, today, end date").
- One day is in the tab order. Arrow keys move by day and by week, Home and End go to the ends of the week, and Page Up and Page Down move by month.
- Moving onto a month that's off screen brings it into view, and Enter or Space picks the day.
- Presets are toggle buttons with \`aria-pressed\`, and the typed inputs have labels, \`aria-invalid\` and a live error message.
` } } },
  argTypes: {
    today: { control: 'text' },
    min: { control: 'text' },
    max: { control: 'text' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    align: { control: 'inline-radio', options: ['left', 'right'] },
    inline: { control: 'boolean' },
    disable: { control: 'boolean' },
    defaultOpen: { table: { disable: true } },
    presets: { table: { disable: true } },
    modelValue: { table: { disable: true } },
  },
  args: { today: TODAY },
}

/** A value readout under the picker, so a story shows what Apply emitted. */
const readout = `
  <div style="margin-top:16px; font-size:0.8125rem; color:var(--ds-color-text-subtle);">
    v-model: <code data-testid="dsdr-value">{{ JSON.stringify(range) }}</code>
  </div>`

const make = (initial, { props = '', open = false } = {}) => ({
  render: (args, context) => ({
    components: { DsDateRangePicker },
    setup: () => {
      const range = ref(initial)
      // Docs pages render every story at once; there an "open" story shows the
      // panel in place instead of stacking popovers over the page.
      const inDocs = context && context.viewMode === 'docs'
      return { range, args, openOnMount: open && !inDocs, inlineInDocs: open && inDocs }
    },
    template: `
      <div style="padding:24px; min-height:${open ? '620px' : '120px'};">
        <ds-date-range-picker v-model="range" v-bind="args" ${props}
          :default-open="openOnMount" :inline="inlineInDocs || args.inline" />
        ${readout}
      </div>`,
  }),
})

/** Closed, with a range applied. This is the trigger as it sits in a page header. */
export const Default = make({ start: '2026-09-22', end: '2026-09-29', preset: null })

/** Open on Sep 22 to 29, 2026. The start and end are filled circles in the brand
 *  blue, the days between are the band, and today (Sep 29) carries the dot.
 *  October's days are disabled because `max` is today: a ledger has no future. */
export const Open = make({ start: '2026-09-22', end: '2026-09-29', preset: null },
  { props: 'min="2026-01-01" max="2026-09-29"', open: true })

/** "Last month" applied: the preset is highlighted in the rail, and the
 *  calendar shows August through September. */
export const PresetSelected = make({ start: '2026-08-01', end: '2026-08-31', preset: 'lastMonth' },
  { props: 'min="2026-01-01" max="2026-09-29"', open: true })
PresetSelected.storyName = 'Preset selected'

/** A range that crosses a month boundary, entered with the typed inputs.
 *  Try typing "2 / 30 / 2026". It is flagged and never applied. */
export const TypedDates = make({ start: '2026-08-24', end: '2026-09-11', preset: null },
  { props: 'min="2026-01-01" max="2026-09-29"', open: true })
TypedDates.storyName = 'Typed dates'

/** A trimmed rail. Presets can be listed by key, or defined as
 *  `{ key, label, range }`. Here that adds a "Last 30 days", which the default
 *  rail doesn't have. */
export const CustomPresets = {
  render: () => ({
    components: { DsDateRangePicker },
    setup: () => {
      const presets = [
        'today',
        { key: 'last7', label: 'Last 7 days', range: (t) => ({ start: shift(t, -6), end: t }) },
        { key: 'last30', label: 'Last 30 days', range: (t) => ({ start: shift(t, -29), end: t }) },
        'thisMonth',
        'lastMonth',
      ]
      return { range: ref({ start: '2026-08-31', end: '2026-09-29', preset: 'last30' }), presets, today: TODAY }
    },
    template: `
      <div style="padding:24px; min-height:120px;">
        <ds-date-range-picker v-model="range" :today="today" :presets="presets" max="2026-09-29" />
        ${readout}
      </div>`,
  }),
}
CustomPresets.storyName = 'Custom presets'

function shift(iso, n) {
  const d = new Date(`${iso}T00:00:00Z`)
  d.setUTCDate(d.getUTCDate() + n)
  return d.toISOString().slice(0, 10)
}

/** Every prop on the controls panel. The readout shows the applied value and
 *  the trigger text a consumer would print. */
export const Playground = {
  args: { today: TODAY, min: '2026-01-01', max: '2026-09-29', label: 'Date range', placeholder: 'Select dates', align: 'left', inline: false, disable: false },
  render: (args) => ({
    components: { DsDateRangePicker },
    setup: () => {
      const range = ref(null)
      const text = computed(() => (range.value ? formatRange(range.value) : 'none'))
      return { args, range, text, presetKeys: DEFAULT_PRESETS.map((p) => p.key).join(', ') }
    },
    template: `
      <div style="padding:24px; min-height:560px;">
        <ds-date-range-picker v-model="range" v-bind="args" />
        ${readout}
        <div style="margin-top:4px; font-size:0.8125rem; color:var(--ds-color-text-subtle);">Label: {{ text }}</div>
        <div style="margin-top:4px; font-size:0.8125rem; color:var(--ds-color-text-subtle);">Preset keys: {{ presetKeys }}</div>
      </div>`,
  }),
}
