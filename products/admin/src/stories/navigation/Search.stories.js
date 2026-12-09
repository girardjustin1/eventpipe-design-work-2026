/** COMPONENTS / Navigation / Search → DsSearch.vue (pill input + results dropdown). */
import { ref, onMounted } from 'vue'
import DsSearch from '../../components/DsSearch.vue'

// Focus the inner input so focus-gated dropdown stories render the panel open.
function useAutoFocus() {
  const root = ref(null)
  onMounted(() => root.value?.querySelector('input')?.focus())
  return root
}

export default {
  id: 'eventpipe-admin-components-navigation-search', title: 'Design System/Components/Navigation/Search',
  component: DsSearch,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Search is the pill-shaped field in the admin app bar. Start typing and a panel of matches opens under it.

## Design
There's no Quasar input under this one. \`DsSearch\` is its own component, a plain input inside a pill, with a magnifier on the left and a clear button that shows up once you've typed something.

The panel only opens while the field has focus and there's a query in it. Each result is a label, and it gets a second line underneath if the result has one. If the search finds nothing, you get a centered "No results found" message in the panel instead.

Enter sends the query, and Escape clears it and closes the panel.

## Implementation
It's in \`DsSearch.vue\`, and it doesn't take much: \`modelValue\`, a \`placeholder\` (which is "Search" unless you change it), a \`results\` array and \`loading\`. A result is an \`id\`, a \`label\` and maybe a \`sublabel\`. While \`loading\` is true the empty message is held back.

You get \`search\` on Enter, \`select\` when someone picks a result, and \`clear\` when the field is reset. The input has \`role="combobox"\`, and its \`aria-label\` comes from the placeholder.

It's used in the app bar and on the Payments list pages in this Storybook. The chart data table has it too, but there it's a filter and the results panel is hidden.
` } } },
}

const sample = [
  { id: 1, label: 'Grand Hyatt, New York', sublabel: 'Hotel · Midtown Manhattan' },
  { id: 2, label: 'Miles Adler', sublabel: 'Guest · Confirmation #A4821' },
  { id: 3, label: 'Pipe #10293', sublabel: 'Room block · 42 rooms' },
]

export const Default = {
  render: () => ({
    components: { DsSearch },
    setup: () => ({ q: ref('') }),
    template: `<div style="max-width:360px"><ds-search v-model="q" /></div>`,
  }),
}

export const WithResults = {
  render: () => ({
    components: { DsSearch },
    setup: () => ({ q: ref('Grand'), results: sample, root: useAutoFocus() }),
    template: `<div ref="root" style="max-width:360px;min-height:280px"><ds-search v-model="q" :results="results" /></div>`,
  }),
}

export const NoResults = {
  render: () => ({
    components: { DsSearch },
    setup: () => ({ q: ref('zzzz'), root: useAutoFocus() }),
    template: `<div ref="root" style="max-width:360px;min-height:260px"><ds-search v-model="q" :results="[]" /></div>`,
  }),
}
