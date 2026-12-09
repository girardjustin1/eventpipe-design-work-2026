/** COMPONENTS / Media & Visuals / Thumbnail → DsThumbnail.vue. */
import DsThumbnail from '../../components/DsThumbnail.vue'

export default {
  id: 'eventpipe-admin-components-media-visuals-thumbnail', title: 'Design System/Components/Media & Visuals/Thumbnail',
  component: DsThumbnail,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A thumbnail is the small square picture next to a record: an event's logo on the Events page, a hotel photo on the Hotels page.

## Design
It's a fixed square. \`size\` is one of five steps (\`xs\` 28 px, \`sm\` 40, \`md\` 56, \`lg\` 80, \`xl\` 120) or any CSS length. When there's no \`src\` it shows an image icon on the sunken surface color.

\`fit\` decides what happens to a picture that isn't square. \`cover\` is for photos, and it fills the square and crops. \`contain\` is for logos, and it shows the whole mark.

The corners are rounded unless you set \`rounded\` to false.

## Rules
- Use it in tables, lists and cards.

## Implementation
\`DsThumbnail.vue\`. Props: \`src\`, \`alt\`, \`size\` (default \`md\`), \`rounded\` (default true) and \`fit\` (default \`cover\`). The hotel photos on the admin pages are generated sample images, and they don't show real hotels.
` } } },
  argTypes: { size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] }, rounded: { control: 'boolean' } },
  args: { size: 'md', rounded: true },
}

export const Default = { render: (args) => ({ components: { DsThumbnail }, setup: () => ({ args }), template: `<ds-thumbnail v-bind="args" />` }) }

export const Sizes = {
  render: () => ({
    components: { DsThumbnail },
    template: `
      <div class="row items-end q-gutter-md">
        <ds-thumbnail size="xs" />
        <ds-thumbnail size="sm" />
        <ds-thumbnail size="md" />
        <ds-thumbnail size="lg" />
        <ds-thumbnail size="xl" />
      </div>`,
  }),
}
