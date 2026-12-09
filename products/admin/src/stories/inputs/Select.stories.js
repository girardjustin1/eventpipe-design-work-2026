/** INPUTS / Select → Quasar: QSelect (native) */
import { ref } from 'vue'
import DsSelect from '../../components/DsSelect.vue'
const roomTypes = ['Standard Queen', 'Deluxe King', 'Twin/Double', 'Ocean View Suite', 'Family Room', 'Executive Suite']
export default {
  id: 'eventpipe-admin-components-forms-select', title: 'Design System/Components/Forms/Select',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Staff pick one value from a list that stays closed until they open it, or pick several if the field is set to \`multiple\`. The **Labeled** example on this page is the Target Hotel field.

## Design
You can write it two ways in admin. **DsSelect** is the labeled one: it's a dense outlined QSelect with a gray label above it, and it sits inside \`DsField\` so it lines up with every other labeled field. A bare **QSelect** with no label is used for the sort and rows-per-page controls on a table.

DsSelect also works around one thing QSelect does. QSelect only shows its \`placeholder\` in searchable mode, so an empty select came out as a blank box, and DsSelect puts the placeholder there in muted text until something is picked.

In admin a dense outlined field is 40 px tall, and DsSelect is dense unless it's told otherwise. Chip selects are left out of that, since they have to grow.

## Rules
- Use it when there are six or more options, when several values are picked and shown as chips, or when the list is grouped or long.
- If there are two to five choices and they can all stay on screen, that's a **Radio Group**.
- If it's free text with suggestions, that's an **Autocomplete**.

## Implementation
\`Select → QSelect\`, and the labeled field is \`DsSelect.vue\`. It has the \`DsField\` props, and on top of those it takes \`placeholder\`, \`multiple\`, \`clearable\`, \`searchable\`, \`disabled\` and \`dense\`. Its dropdown icon is \`expand_more\`. If you want the labeled version with several values, that has its own page, **Multi-Select**.
` } } },
}

export const Basic = {
  render: () => ({ setup: () => ({ v: ref('Deluxe King'), roomTypes }), template: `<q-select v-model="v" :options="roomTypes" outlined label="Room type" style="max-width:320px" />` }),
}

export const Multiple = {
  render: () => ({ setup: () => ({ v: ref(['Free WiFi', 'Breakfast included']), opts: ['Free WiFi','Breakfast included','Pool','Pet friendly','Free parking','Spa'] }), template: `<q-select v-model="v" :options="opts" outlined multiple use-chips label="Amenities" style="max-width:340px" />` }),
}

export const Rooms = {
  parameters: { docs: { description: { story: 'A narrow select for a small number, here the number of rooms.' } } },
  render: () => ({ setup: () => ({ v: ref(1), opts: [1,2,3,4,5] }), template: `<q-select v-model="v" :options="opts" outlined label="Rooms" style="max-width:200px" />` }),
}

/** The labeled select, DsSelect, as the "Target Hotel" field: a gray label above an
 *  outlined control with an `expand_more` chevron. The second field is empty, so it
 *  shows its placeholder in muted text. Both follow the Form Field layout. */
export const Labeled = {
  render: () => ({
    components: { DsSelect },
    setup: () => ({ hotel: ref('Grand Plaza Hotel'), producer: ref(null),
      hotels: ['Grand Plaza Hotel', 'The Summit Lodge Denver', 'Pinnacle Hotel Denver', 'Skyline Suites Denver'],
      producers: ['Harbor Team Travel', 'Global Sports Group', 'Summit Events Co.'] }),
    template: `
      <div class="column q-gutter-lg" style="max-width:340px">
        <ds-select v-model="hotel" :options="hotels" label="Target Hotel" required />
        <ds-select v-model="producer" :options="producers" label="Event Producer" placeholder="Data" clearable
          tooltip="Who is running this event." />
      </div>`,
  }),
}
