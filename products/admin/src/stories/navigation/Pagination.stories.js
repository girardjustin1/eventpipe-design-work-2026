/** NAVIGATION / Pagination → DsPagination (wraps QPagination) */
import { ref } from 'vue'
import DsPagination from '../../components/DsPagination.vue'
export default {
  id: 'eventpipe-admin-components-navigation-pagination', title: 'Design System/Components/Navigation/Pagination',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Pagination moves through a long list one page at a time. In the admin it sits in the footer of a table, and on the Payments tables it also tells you which rows you're looking at.

## Design
\`DsPagination\` is the design system's pager. Under it is Quasar's \`QPagination\`, and the wrapper pins that to one setup, the one in the **Rich** example.

The first and last page numbers always show, with previous and next arrows. There are up to six page buttons by default, and the color is primary. It is built so there's one pager in the product and not one per screen.

Give it \`total\`, \`pageSize\` and \`noun\` and you also get a summary to the left of the control: "Showing 11–20 of 33 payouts". The Payments tables use that footer. With a single page the control hides, but the summary stays.

## Rules
- Use it for a long list or table where loading every row at once isn't practical.
- A continuous feed scrolls instead.
- Don't copy the **Basic** example. It's plain \`QPagination\` and it's only here for reference.

## Implementation
\`DsPagination.vue\`. \`v-model\` is the page, counted from 1. Leave it off and the component keeps its own page, which is handy in a static mock.

The page count comes from \`max\`, or from \`total\` and \`pageSize\` if \`max\` isn't set, and \`maxPages\` (default 6), \`nounOne\` and \`hideSinglePage\` (default true) cover the rest. The wrapper is a \`nav\` labeled "Pagination" and the summary is an \`aria-live="polite"\` region.

\`\`\`html
<ds-pagination v-model="page" :total="rows.length" :page-size="10" noun="payouts" />
\`\`\`

The Payments tables in this Storybook use it, but not everything does. Five files call \`QPagination\` directly, among them the Users and Room Types pages, the bulk reservation flow and the Producer Portal flow.
` } } },
}
export const Basic = {
  render: () => ({ setup: () => ({ page: ref(3) }), template: `<q-pagination v-model="page" :max="9" color="primary" />` }),
}
/** The standard pager. This story renders the DsPagination component. */
export const Rich = {
  render: () => ({ components: { DsPagination }, setup: () => ({ page: ref(3) }), template: `<ds-pagination v-model="page" :max="15" />` }),
}

/** In a table footer: the result summary on the left, the pager on the right. */
export const WithSummary = {
  name: 'With summary',
  render: () => ({
    components: { DsPagination },
    setup: () => ({ page: ref(2) }),
    template: `<div style="max-width:900px;"><ds-pagination v-model="page" :total="33" :page-size="10" noun="payouts" /></div>`,
  }),
}
