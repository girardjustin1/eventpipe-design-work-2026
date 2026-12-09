/** DATA DISPLAY / Icon → Quasar: QIcon (native). See Foundations/Icons for the system. */
export default {
  title: 'Design System/Components/Media & Visuals/Icon',
  id: 'presto-booking-components-media-visuals-icon',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
This page is the icon component by itself: one icon with a name, a size and a color. The icon sets and the sizing rules are on **Foundations / Icons**.

## Design
There's nothing custom here. It's Quasar's **QIcon** drawing Material Icons, so \`name\` is a Material icon name like \`hotel\`, \`favorite\` or \`settings\`.

Color takes a Quasar brand color such as \`primary\` or \`negative\`, and size takes any CSS length. The examples use 32px and 2rem.

## Implementation
\`Icon → QIcon\` (native).
` } } },
}
export const Basic = {
  render: () => ({ template: `<q-icon name="hotel" size="32px" color="primary" />` }),
}
export const ColorsAndSizes = {
  render: () => ({ template: `
    <div class="q-gutter-md row items-center">
      <q-icon name="favorite" color="negative" size="2rem" />
      <q-icon name="bolt" color="warning" size="2rem" />
      <q-icon name="cloud" color="info" size="2rem" />
      <q-icon name="settings" color="primary" size="2rem" />
    </div>` }),
}
