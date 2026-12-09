/** BASE COMPONENTS / Multi-Select → DsSelect (multiple) + QSelect chips. */
import { ref } from 'vue'
import DsSelect from '../../components/DsSelect.vue'

export default {
  id: 'eventpipe-admin-components-forms-multi-select', title: 'Design System/Components/Forms/Multi-Select',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Multi-Select is for picking several values out of one list. The compliance reminder settings in this Storybook use it for Compliance Statuses to Include.

## Design
The labeled one is really **Select** with \`multiple\` switched on, which means it's the same \`DsSelect.vue\` with the same Form Field label above it. What's been chosen shows as text in the field, and \`clearable\` adds a button that empties it.

**Searchable** isn't built the same way. That one's a plain QSelect with \`use-input\` and \`use-chips\`, it carries Quasar's own label inside the control, and the list narrows as you type.

## Rules
- If the job is moving items between two lists, that's **Transfer List**.

## Implementation
\`Multi-Select → DsSelect.vue\` (\`multiple\`) → \`QSelect\`. The searchable example is \`QSelect\` with \`multiple use-input use-chips\` and a filter function.
` } } },
}

export const Labeled = {
  render: () => ({
    components: { DsSelect },
    setup: () => ({ v: ref(['Engineering', 'Product']), opts: ['Engineering', 'Product', 'Design', 'Sales', 'Operations', 'Finance'] }),
    template: `<div style="max-width:380px"><ds-select v-model="v" :options="opts" label="Teams" multiple clearable required /></div>`,
  }),
}

export const Searchable = {
  render: () => ({
    setup: () => {
      const all = ['Acme Corp','Globex','Initech','Umbrella','Soylent','Hooli','Stark']
      const v = ref([])
      const opts = ref([...all])
      const filter = (val, update) => update(() => {
        const n = val.toLowerCase(); opts.value = all.filter(o => o.toLowerCase().includes(n))
      })
      return { v, opts, filter }
    },
    template: `
      <div style="max-width:380px">
        <q-select v-model="v" :options="opts" @filter="filter" outlined dense multiple use-input use-chips
          label="Organizations" input-debounce="0" />
      </div>`,
  }),
}
