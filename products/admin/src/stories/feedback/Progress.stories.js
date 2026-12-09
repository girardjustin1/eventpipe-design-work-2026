/** FEEDBACK / Progress → Quasar: QLinearProgress / QCircularProgress / QSpinner (native) */
export default {
  id: 'eventpipe-admin-components-feedback-status-progress', title: 'Design System/Components/Feedback & Status/Progress',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Progress is how the screen shows that work is under way. A determinate bar or ring tells you how much is done, and an indeterminate one only tells you something is happening.

## Design
It's all Quasar, with no wrapper. \`QLinearProgress\` does the bars, \`QCircularProgress\` does the rings, and then there's the \`QSpinner\` family.

In **Linear** you get a plain bar at 60%, a striped 10 px bar with rounded ends, and an indeterminate bar. In **Circular** there's a ring with its value printed inside it and an indeterminate ring next to that. **Spinners** lines up five of Quasar's spinners.

## Rules
- Use determinate when the amount done is known, an upload for example, and indeterminate when the wait has no known length.
- A placeholder in the shape of the content is a **Skeleton**.
- Blocking the whole screen is a **Backdrop**.

## Implementation
The mapping is \`Progress → QLinearProgress · QCircularProgress · QSpinner\`, with no wrapper. If you want to see one used, the bulk reservation flow in this Storybook puts an indeterminate bar in a modal while its changes are being applied.
` } } },
}
export const Linear = {
  render: () => ({ template: `
    <div class="column q-gutter-md" style="max-width:360px">
      <q-linear-progress :value="0.6" color="primary" />
      <q-linear-progress :value="0.4" color="accent" stripe size="10px" rounded />
      <q-linear-progress indeterminate color="secondary" />
    </div>` }),
}
export const Circular = {
  render: () => ({ template: `
    <div class="q-gutter-md row items-center">
      <q-circular-progress :value="68" size="80px" :thickness="0.2" color="primary" track-color="grey-3" show-value>68%</q-circular-progress>
      <q-circular-progress indeterminate size="50px" color="accent" />
    </div>` }),
}
export const Spinners = {
  render: () => ({ setup: () => ({ list: ['QSpinner','QSpinnerDots','QSpinnerGears','QSpinnerHourglass','QSpinnerOrbit'] }), template: `
    <div class="q-gutter-lg row items-center">
      <component v-for="s in list" :key="s" :is="s" color="primary" size="36px" />
    </div>` }),
}
