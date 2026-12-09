/** LAYOUT / Grid → Quasar grid CSS classes (.row / .col-* / q-col-gutter-*) */
export default {
  title: 'Design System/Components/Layout & Structure/Grid',
  id: 'presto-booking-components-layout-structure-grid',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
There's no grid component. The grid is Quasar's 12-column one, and you get at it with CSS classes.

## Design
\`row\` makes the row, and each child says how many of the 12 columns it wants: \`col-6\`, \`col-4\`, \`col-3\`. To change that by screen width you put a breakpoint in the middle of the class, so \`col-12 col-md-6 col-lg-4\` is full width, then half, then a third. Gutters are \`q-col-gutter-md\` on the row.

The breakpoint is one of \`xs\`, \`sm\`, \`md\`, \`lg\` or \`xl\`. **Foundations / Breakpoints** has the widths.

## Rules
- Use it when the layout runs in two directions, a grid of cards for instance.
- If it only runs in one, that's **Stack**.

## Implementation
\`Grid → Quasar grid classes\` (\`row\`, \`col-*\`, \`q-col-gutter-*\`). None of it is custom.
` } } },
}
const cell = (label) => `<div class="bg-primary text-white flex flex-center" style="height:64px;border-radius:8px">${label}</div>`
export const TwelveColumns = {
  render: () => ({ template: `
    <div class="q-col-gutter-md">
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-6">${cell('col-6')}</div>
        <div class="col-6">${cell('col-6')}</div>
      </div>
      <div class="row q-col-gutter-md q-mb-md">
        <div class="col-4">${cell('col-4')}</div>
        <div class="col-4">${cell('col-4')}</div>
        <div class="col-4">${cell('col-4')}</div>
      </div>
      <div class="row q-col-gutter-md">
        <div class="col-3" v-for="n in 4" :key="n">${cell('col-3')}</div>
      </div>
    </div>` }),
}
export const Responsive = {
  parameters: { docs: { description: { story: 'Resize the canvas. The four cells sit in one column, then two from `sm`, then four from `lg`.' } } },
  render: () => ({ template: `
    <div class="row q-col-gutter-md">
      <div class="col-12 col-sm-6 col-lg-3" v-for="n in 4" :key="n">${cell('12 / sm-6 / lg-3')}</div>
    </div>` }),
}
