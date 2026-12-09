/** BASE COMPONENTS / Inputs / Input → DsInput.vue (text). */
import { ref } from 'vue'
import DsInput from '../../components/DsInput.vue'

export default {
  id: 'eventpipe-admin-components-forms-input', title: 'Design System/Components/Forms/Input',
  component: DsInput,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Input is the single-line text field on the admin forms, the one for a name or an email or a password. It sits inside **Form Field**, which supplies its label, required mark, tooltip, helper and error text.

## Design
There's not much to it underneath: Quasar's outlined **QInput**, with a thin wrapper called \`DsInput.vue\` around it. The label goes above the control and it never floats inside.

The height comes from one rule in \`app.scss\`. Any dense outlined field is 40 px tall, and it's a hard 40 so a field with an icon in it ends up the same as a plain one. Corners are 4 px.

Icons at either end of a field are 20 px where Quasar would give you 24. At 24 a heavy glyph like the password eye looks bigger than a light one like the calendar, so they all get the one size.

Fields don't have a shadow either. Quasar's standout variant is built on one, and \`app.scss\` flattens it so that fields stay on the same elevation as the rest of the form.

## Rules
- Set \`type\` when the field is a password, an email or a phone number. A password gets a show and hide icon.
- If there's an \`error\` message it takes the place of the \`hint\` under the field, and the control goes into its error state.
- Numbers, money amounts and dates are this same component with another \`type\`, and each has a page of its own: **Input Number**, **Input Payment**, **Input Date**.

## Implementation
\`Input → DsInput.vue → QInput\` (outlined, dense by default) inside \`DsField.vue\`. Beyond the Form Field props it takes \`type\`, \`placeholder\`, \`prefix\`, \`suffix\`, \`mask\`, \`clearable\`, \`disabled\`, \`readonly\` and \`dense\`.
` } } },
  argTypes: {
    label: { control: 'text' }, required: { control: 'boolean' },
    tooltip: { control: 'text' }, hint: { control: 'text' }, error: { control: 'text' },
    placeholder: { control: 'text' }, type: { control: 'select', options: ['text', 'password', 'email', 'tel'] },
  },
  args: { label: 'Name', placeholder: 'Data', type: 'text' },
}

export const Default = { render: (args) => ({ components: { DsInput }, setup: () => ({ args, v: ref('') }), template: `<div style="max-width:340px"><ds-input v-model="v" v-bind="args" /></div>` }) }

export const Variations = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ a: ref(''), b: ref(''), c: ref(''), d: ref('') }),
    template: `
      <div class="column q-gutter-lg" style="max-width:340px">
        <ds-input v-model="a" label="Name" required placeholder="Data" />
        <ds-input v-model="b" label="Email" type="email" placeholder="you@example.com" hint="We never share it." />
        <ds-input v-model="c" label="Password" type="password" placeholder="••••••••" />
        <ds-input v-model="d" label="Alias Identifier" placeholder="Drew's Alias Name" clearable />
      </div>`,
  }),
}
