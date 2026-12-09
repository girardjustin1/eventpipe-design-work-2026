/** INPUTS / Select → Quasar: QSelect (native) */
import { ref } from 'vue'
const roomTypes = ['Standard Queen', 'Deluxe King', 'Twin/Double', 'Ocean View Suite', 'Family Room', 'Executive Suite']
export default {
  title: 'Design System/Components/Forms/Select',
  id: 'presto-booking-components-forms-select',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A guest picks one value from a list that stays closed until they open it, or picks several if the field is set to \`multiple\`. The examples on this page are a room type, a handful of amenities and a number of rooms.

## Design
There's no wrapper around this one. It's Quasar's **QSelect**, outlined like every other QInput and QSelect in the Presto source, and the 4 px corners come from the outlined-field override in \`app.scss\`.

In the Presto components it appears as one field only, Booking Type in the booking widget, with two options. It's the default when the widget has no tabs. The widget also has a radio pair for the same choice behind \`modeRadio\`, which the code labels an alternate-layout exploration.

## Rules
- Use it when there are six or more options, when the guest picks several values and they show as chips, or when the list is grouped or long.
- If there are two to five choices and they can all stay on screen, that's a **Radio Group**.
- If it's free text with suggestions, that's an **Autocomplete**.

## Implementation
\`Select → QSelect\`, used directly. Add \`multiple\` and \`use-chips\` and you get the chip version shown in **Multiple**. **Autocomplete** and **Time Picker** are both QSelect underneath.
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
