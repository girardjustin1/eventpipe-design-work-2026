/** BASE COMPONENTS / Inputs / Input Tags → QSelect (chips, add-on-type) in Form Field. */
import { ref } from 'vue'
import DsField from '../../components/DsField.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-tags', title: 'Design System/Components/Forms/Input Tags',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Input Tags is free-form tag entry. Staff type a value and press Enter, and it turns into a chip in the field.

## Design
It isn't a new component. It's Quasar's **QSelect** set up to take typed values, with \`use-input\`, \`use-chips\`, \`multiple\` and \`new-value-mode="add-unique"\`, so the same tag can't be added twice. It sits in the control slot of **Form Field**.

The first example has no list of options, and it hides the dropdown icon. **With Suggestions** passes a list as well, narrows it as you type, and still accepts a value that isn't on it.

The 40 px control height in \`app.scss\` leaves chip selects out, since they have to grow.

## Implementation
\`Input Tags → QSelect\` (\`outlined dense use-input use-chips multiple new-value-mode="add-unique"\`) inside \`DsField.vue\`. The chips take the chip override in \`app.scss\`: weight 500 and 20 px icons.
` } } },
}

export const Default = {
  render: () => ({
    components: { DsField },
    setup: () => ({ tags: ref(['Engineering', 'Product']) }),
    template: `
      <div style="max-width:380px">
        <ds-field label="Teams" hint="Press Enter to add a tag.">
          <q-select v-model="tags" outlined dense use-input use-chips multiple hide-dropdown-icon
            new-value-mode="add-unique" input-debounce="0" placeholder="Add a team" />
        </ds-field>
      </div>`,
  }),
}

export const WithSuggestions = {
  render: () => ({
    components: { DsField },
    setup: () => {
      const all = ['Acme Corp', 'Globex', 'Initech', 'Umbrella', 'Soylent']
      const tags = ref(['Acme Corp'])
      const opts = ref([...all])
      const filter = (val, update) => update(() => {
        const n = val.toLowerCase(); opts.value = all.filter(o => o.toLowerCase().includes(n))
      })
      return { tags, opts, filter }
    },
    template: `
      <div style="max-width:380px">
        <ds-field label="Organizations">
          <q-select v-model="tags" :options="opts" @filter="filter" outlined dense use-input use-chips multiple
            new-value-mode="add-unique" input-debounce="0" placeholder="Add or pick" />
        </ds-field>
      </div>`,
  }),
}
