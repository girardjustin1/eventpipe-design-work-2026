/** INPUTS / Autocomplete: Quasar QSelect with use-input and @filter */
import { ref } from 'vue'
const destinations = ['New York, USA', 'Paris, France', 'Tokyo, Japan', 'London, UK', 'Rome, Italy', 'Barcelona, Spain', 'Dubai, UAE', 'Sydney, Australia', 'Cancún, Mexico']
export default {
  title: 'Design System/Components/Forms/Autocomplete',
  id: 'presto-booking-components-forms-autocomplete',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The guest types, and the list gets shorter. That's all an autocomplete is here: a select with a text box in it, for lists that are too long to scroll through. The example is a "Where to?" field with nine destinations.

## Design
There's no custom component under it. It's Quasar's **QSelect** with \`use-input\` turned on, and a \`@filter\` handler that keeps any option containing what the guest typed, in upper or lower case. The example has no debounce, so the list changes on every keystroke. When nothing's left, the \`#no-option\` slot shows a gray line that reads "No destinations found".

## Rules
- Use it when the list is long and typing beats scrolling, which means destinations, cities and hotels.
- If the list is short and fixed, a **Select** or a **Radio Group** does the job.
- Don't leave the \`#no-option\` slot empty, give it a line that says nothing matched.
- If the options are coming from a server, set \`loading\` while they're fetched.

## Implementation
In Quasar terms it's \`QSelect\` with \`use-input\` and \`@filter\`. The file header suggests wrapping it as \`PrestoAutocomplete\`, but that wrapper isn't in the repo yet. Nothing else in Presto uses \`use-input\`, and the property search in the Browse Hotels filters is a plain text input with a suggestion list of its own.
` } } },
}

export const Basic = {
  render: () => ({
    setup() {
      const model = ref(null)
      const options = ref(destinations)
      const filterFn = (val, update) => update(() => {
        const n = val.toLowerCase()
        options.value = destinations.filter((o) => o.toLowerCase().includes(n))
      })
      return { model, options, filterFn }
    },
    template: `
      <q-select v-model="model" :options="options" outlined use-input input-debounce="0"
        label="Where to?" @filter="filterFn" style="max-width:340px" clearable>
        <template #prepend><q-icon name="place" /></template>
        <template #no-option><q-item><q-item-section class="text-grey">No destinations found</q-item-section></q-item></template>
      </q-select>`,
  }),
}
