/** DATA DISPLAY / Tooltip → Quasar: QTooltip (native) */
export default {
  id: 'eventpipe-admin-components-typography-content-tooltip', title: 'Design System/Components/Typography & Content/Tooltip',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A tooltip is a short label that shows on hover or focus. In the admin it names icon-only buttons, like Dismiss and Close, and it's what the info icon beside a field label opens.

## Design
There's nothing custom here. It's Quasar's **QTooltip**, placed inside the element it describes. \`DsField\` has a \`tooltip\` prop that puts one on an info icon next to the label, above the icon and centered.

## Rules
- Use it to name an icon-only button, or to show a value that's been cut short.
- Don't put anything that has to be read in one. A tooltip goes away by itself and a touch screen has no hover, so that kind of thing goes on the page as text.
- Anchor it to something that takes keyboard focus, so it isn't hover-only.

## Implementation
\`Tooltip → QTooltip\` (native; child of the anchor element).
` } } },
}
export const Basic = {
  render: () => ({ template: `
    <q-btn color="primary" icon="help" label="Hover me">
      <q-tooltip class="bg-dark" :offset="[0,8]">Helpful tooltip text</q-tooltip>
    </q-btn>` }),
}
export const OnIcon = {
  render: () => ({ template: `
    <q-icon name="info" size="28px" color="primary">
      <q-tooltip>More information</q-tooltip>
    </q-icon>` }),
}
