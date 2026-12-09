/** BASE COMPONENTS / Form Field → DsField.vue (the standard field wrapper). */
import { ref } from 'vue'
import DsField from '../../components/DsField.vue'
import DsInput from '../../components/DsInput.vue'

export default {
  id: 'eventpipe-admin-components-forms-form-field', title: 'Design System/Components/Forms/Form Field',
  component: DsField,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The form field is the wrapper that goes around a control. It's what puts the label above the control and the helper or error line below it, and it has a few optional pieces too: a required mark, a tooltip and a sub-label.

## Design
The label sits above the control, stacked, and it doesn't float. **Input**, **Input Number**, **Select** and the others are composed inside this wrapper, so every field lines up.

Reading down, you get a gray label, a gray sub-label if there is one, the slot for the control, and then one line for a message. The label can have a red \`*\` on it for required and an info icon that shows a tooltip on hover. If \`error\` is set, it takes the hint's place and it's red.

\`\`\`
Label *  ⓘ
sub-label (optional)
┌────────────────────┐
│  control (slot)     │
└────────────────────┘
helper text  · or ·  error text
\`\`\`

Single-line fields built this way are dense by default, and a dense outlined field is 40 px tall. A field with a floating label is left at its natural height in \`app.scss\`, because that label needs room to move up to the top on focus.

## Implementation
The component is \`DsField.vue\`. It takes \`label\`, \`required\`, \`tooltip\`, \`sublabel\`, \`hint\`, \`error\` and \`disabled\`, and \`disabled\` dims the whole field. \`DsInput\`, \`DsSelect\`, \`DsFileField\` and \`DsRichTextEditor\` each wrap their control in it.
` } } },
  argTypes: {
    label: { control: 'text' },
    required: { control: 'boolean' },
    tooltip: { control: 'text' },
    sublabel: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
  },
}

export const Anatomy = {
  args: {
    label: 'Event Name',
    required: true,
    tooltip: 'The public name shown to attendees.',
    hint: 'Appears on the booking page.',
  },
  render: (args) => ({
    components: { DsField, DsInput },
    setup: () => ({ args, v: ref('') }),
    template: `<div style="max-width:340px"><ds-field v-bind="args"><q-input v-model="v" outlined dense placeholder="Data" /></ds-field></div>`,
  }),
}

export const States = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ a: ref(''), b: ref(''), c: ref('') }),
    template: `
      <div class="column q-gutter-lg" style="max-width:340px">
        <ds-input v-model="a" label="Default" placeholder="Data" />
        <ds-input v-model="b" label="Required" required tooltip="This field is required." placeholder="Data" />
        <ds-input v-model="c" label="With error" error="This field is required." placeholder="Data" />
        <ds-input model-value="" label="Disabled" disabled placeholder="Data" />
      </div>`,
  }),
}
