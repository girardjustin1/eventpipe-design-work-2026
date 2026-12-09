/** DATA DISPLAY / Avatar → Quasar: QAvatar (native) */
import guestPortrait from '../../../../shared/hotel/guest-portrait.jpg'
export default {
  title: 'Design System/Components/Media & Visuals/Avatar',
  id: 'presto-booking-components-media-visuals-avatar',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
An avatar stands in for a guest, a reviewer or a property. It shows initials, an icon or a photo.

## Design
There's nothing custom here. It's Quasar's **QAvatar**, a filled circle unless you add \`rounded\`, which turns it into a square with rounded corners. Size takes Quasar's named steps (\`sm\`, \`md\`, \`lg\`, \`xl\`) or a pixel value, and the photo in the example is 56 px.

## Rules
- Use it for guest profiles, review authors, account menus and property contacts.

## Implementation
\`Avatar → QAvatar\` (native). On the **Chip** page there's one inside a chip.
` } } },
}
export const Basic = {
  render: () => ({ template: `<q-avatar color="primary" text-color="white">JG</q-avatar>` }),
}
export const Variants = {
  render: () => ({ setup: () => ({ guestPortrait }), template: `
    <div class="q-gutter-md row items-center">
      <q-avatar color="primary" text-color="white">JG</q-avatar>
      <q-avatar color="accent" text-color="white" icon="person" />
      <q-avatar rounded color="secondary" text-color="white" icon="star" />
      <q-avatar size="56px"><img :src="guestPortrait" /></q-avatar>
    </div>` }),
}
export const Sizes = {
  render: () => ({ setup: () => ({ sizes: ['sm','md','lg','xl'] }), template: `
    <div class="q-gutter-md row items-center">
      <q-avatar v-for="s in sizes" :key="s" :size="s" color="primary" text-color="white">{{ s }}</q-avatar>
    </div>` }),
}
