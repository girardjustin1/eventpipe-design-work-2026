/** DATA DISPLAY / Tooltip → Quasar: QTooltip (native) */
export default {
  title: 'Design System/Components/Typography & Content/Tooltip',
  id: 'presto-booking-components-typography-content-tooltip',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A tooltip is a short label that shows when a guest hovers over something or tabs to it. In the booking flow it's on the small info button beside a fee line or the Security Code field, and it says what that fee or field is.

## Design
There's nothing custom here. It's Quasar's **QTooltip**, placed inside the element it describes. In the booking flow that element is a real button with an \`aria-label\`, such as "About taxes and fees", and the tooltip opens above it, centered and 8 px away.

## Rules
- Use it to name an icon-only button, or to show a value that's been cut short.
- Don't put anything the guest has to read in one. A tooltip goes away by itself and a touch screen has no hover, so that kind of thing goes on the page as text.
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
