/** COMPONENTS / Feedback & Status / Status → DsStatus.vue (dot + pill). */
import DsStatus from '../../components/DsStatus.vue'

export default {
  id: 'eventpipe-admin-components-feedback-status-status', title: 'Design System/Components/Feedback & Status/Status',
  component: DsStatus,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Status tells you the state of a record in a word or two, like Active, Pending or Cancelled. It comes two ways, as a dot for table cells and as a pill for cards.

## Design
You don't pick the color, because the label does that. \`DsStatus\` has a list of status words built in, and it looks the label up in that list to get a tone, which is why Active comes out green and Cancelled comes out red with no prop set. Pending gets the warning yellow, and Inactive and Draft get a neutral gray.

A label that isn't in the list is neutral as well. If you'd rather choose, set \`tone\` yourself and the lookup is skipped. \`info\` is not in the word list, so that tone comes only from setting the prop.

On the dot, the 9 px circle takes the tone color and the label next to it stays in the default text color. The pill fills with the bold tone color and its label is white at weight 700. The warning pill is the exception, with dark text, and the comment in the file says that's for contrast on the yellow.

## Implementation
The file is \`DsStatus.vue\`. The props are \`label\`, which is required, \`variant\`, which is \`dot\` or \`pill\` and starts as \`dot\`, and \`tone\`. The lookup matches the whole label and it ignores case.
` } } },
  argTypes: { variant: { control: 'select', options: ['dot', 'pill'] }, tone: { control: 'select', options: ['', 'success', 'warning', 'danger', 'info', 'neutral'] } },
  args: { label: 'Active', variant: 'dot' },
}

export const Default = { render: (args) => ({ components: { DsStatus }, setup: () => ({ args }), template: `<ds-status v-bind="args" />` }) }

export const Dots = {
  render: () => ({ components: { DsStatus }, template: `
    <div class="column q-gutter-sm">
      <ds-status label="Active" /><ds-status label="Pending" /><ds-status label="Inactive" />
      <ds-status label="Invitation Expired" /><ds-status label="Cancelled" />
    </div>` }),
}

export const Pills = {
  render: () => ({ components: { DsStatus }, template: `
    <div class="row q-gutter-sm">
      <ds-status variant="pill" label="Active" /><ds-status variant="pill" label="Pending" />
      <ds-status variant="pill" label="Inactive" /><ds-status variant="pill" label="Cancelled" />
    </div>` }),
}
