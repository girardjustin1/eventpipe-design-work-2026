// DATA DISPLAY / Amenity — the atomic icon + label amenity item, plus the
// shared amenities catalog it draws from (src/lib/amenities.js).
import Amenity from '../../components/Amenity.vue'
import { AMENITIES, AMENITY_CATEGORIES, popularAmenities } from '../../lib/amenities.js'

export default {
  title: 'Design System/Components/Typography & Content/Amenity',
  id: 'presto-booking-components-typography-content-amenity',
  component: Amenity,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    variant: { control: 'inline-radio', options: ['inline', 'chip'] },
    icon: { control: 'text' },
    label: { control: 'text' },
  },
  args: { amenity: null, icon: 'pool', label: 'Swimming Pool', size: 'md', variant: 'inline' },
  parameters: { docs: { description: { component: `
## Overview
An amenity is one icon with a label next to it: a pool, free WiFi, parking. On the Hotel Details step it's this component that draws them, first in the summary header's popular row and then again further down in the Amenities section.

## Design
There are two ways to feed it. You can hand it an \`amenity\` object from the catalog in \`src/lib/amenities.js\`, or you can give it an \`icon\` and a \`label\` yourself, and if it gets both then the catalog object wins.

The catalog is one flat list, ${AMENITIES.length} amenities in ${AMENITY_CATEGORIES.length} categories, and each entry has a key, a Material icon name, a label and a category. There are a few helpers for pulling lists out of it (\`getAmenities\`, \`popularAmenities\`, \`filterAmenities\`, \`amenityGroups\`). The amenity filter on Browse Hotels reads the same catalog, but it doesn't use this component, it draws its own checkboxes.

It comes in three sizes (\`sm\`, \`md\`, \`lg\`) and two variants. \`inline\` is the icon and the text with nothing around them. \`chip\` puts them in a bordered pill, and it's built for dense, tappable spots like filters.

## Rules
- Add a new amenity to the catalog, so every list that reads it picks it up.

## Implementation
\`Amenity.vue\`. In this Storybook four components use it: the Hotel Summary Header, the Amenities section, the property facts block and the availability dialog on Browse Hotels.
` } } },
}

/** A single amenity. Change it in Controls. */
export const Default = {
  render: (args) => ({
    components: { Amenity },
    setup: () => ({ args }),
    template: `<amenity v-bind="args" />`,
  }),
}

/** Sizes. */
export const Sizes = {
  render: () => ({
    components: { Amenity },
    template: `<div style="display:flex;align-items:center;gap:24px"><amenity icon="pool" label="Pool" size="sm" /><amenity icon="pool" label="Pool" size="md" /><amenity icon="pool" label="Pool" size="lg" /></div>`,
  }),
}

/** The chip variant: bordered pills, built for filters. */
export const Chips = {
  render: () => ({
    components: { Amenity },
    setup: () => ({ items: popularAmenities() }),
    template: `<div style="display:flex;flex-wrap:wrap;gap:10px"><amenity v-for="a in items" :key="a.key" :amenity="a" variant="chip" /></div>`,
  }),
}

/** The full catalog, grouped by category. */
export const Catalog = {
  render: () => ({
    components: { Amenity },
    setup: () => ({ categories: AMENITY_CATEGORIES, all: AMENITIES }),
    template: `
      <div style="display:flex;flex-direction:column;gap:20px;max-width:900px">
        <div v-for="cat in categories" :key="cat">
          <div style="font-weight:700;color:var(--ds-color-text);margin-bottom:10px">{{ cat }}</div>
          <div style="display:flex;flex-wrap:wrap;gap:12px 24px">
            <amenity v-for="a in all.filter(x => x.category === cat)" :key="a.key" :amenity="a" size="sm" />
          </div>
        </div>
      </div>`,
  }),
}
