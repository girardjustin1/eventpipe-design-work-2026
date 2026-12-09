/** COMPONENTS / Forms / URL Field → DsInput (type=url) with a leading link icon. */
import { ref } from 'vue'
import DsInput from '../../components/DsInput.vue'
import DsField from '../../components/DsField.vue'

export default {
  id: 'eventpipe-admin-components-forms-url-field', title: 'Design System/Components/Forms/URL Field',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A URL field is a text field with \`type="url"\`, for a web address such as the booking page link shown to attendees.

## Design
The plain version is **DsInput** with \`type="url"\`, so it gets the standard label above a dense outlined field.

DsInput has no slot for a leading icon. So the version with the \`link\` icon is built the long way: a QInput with the icon in its \`prepend\` slot, wrapped in \`DsField\` for the label and hint.

## Implementation
\`URL Field → DsInput type="url"\`. \`url\` isn't in the type list in DsInput's comment, and the value passes straight through to QInput.
` } } },
}

export const Default = {
  render: () => ({
    components: { DsInput },
    setup: () => ({ url: ref('') }),
    template: `<div style="max-width:360px"><ds-input v-model="url" type="url" label="Website" placeholder="https://example.com" /></div>`,
  }),
}

export const WithIcon = {
  render: () => ({
    components: { DsField },
    setup: () => ({ url: ref('') }),
    template: `
      <div style="max-width:360px">
        <ds-field label="Booking page URL" hint="Shown to attendees.">
          <q-input v-model="url" outlined dense type="url" placeholder="https://book.example.com/…" hide-bottom-space>
            <template #prepend><q-icon name="link" /></template>
          </q-input>
        </ds-field>
      </div>`,
  }),
}
