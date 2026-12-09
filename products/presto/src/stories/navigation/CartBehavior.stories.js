// APP SHELL / Cart Behavior — REQ-117 interaction study. The Browse Hotels
// screen with the group-block cart opening two different ways: as an OVERLAY
// (slides over a scrim) or as a PUSH (shoves the page content to the left,
// as a persistent side panel). Use the "Cart behavior" toolbar at the top to flip between them
// and open/close the cart, or switch the `behavior` control.
import CartBehavior from '../../components/CartBehavior.vue'

// A representative group-block hold: two hotels, one with a single night, one
// with two nights at different rates.
const holdCart = {
  hotels: [
    { name: 'Courtyard by Marriott Downtown', imageCategories: ['rooms', 'suites'], seed: 1, rooms: [
      { type: 'Urban King', summary: '1 King Bed · Sleeps 2', nights: [{ date: 'Wed, 6/16/2027', qty: 2, roomsLeft: 8, price: 99 }] },
    ] },
    { name: 'The Concord Hotel Convention Center', imageCategories: ['lobby', 'rooms'], seed: 2, rooms: [
      { type: 'Urban King', summary: '1 King Bed · Sleeps 2', nights: [
        { date: 'Thu, 6/17/2027', qty: 1, roomsLeft: 5, price: 364 },
        { date: 'Fri, 6/18/2027', qty: 1, roomsLeft: 5, price: 374 },
      ] },
    ] },
  ],
}

export default {
  title: 'Design System/App Chrome/Cart Behavior',
  id: 'presto-booking-app-shell-cart-behavior',
  component: CartBehavior,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
This is a study, not part of the booking site. It opens the group-block cart (rooms held for a group or team) on the Browse Hotels screen in two ways, so the two can be tried against each other before one is picked.

## Design
**Overlay** slides the cart in over a dark scrim. The page under it doesn't move, and a click on the scrim closes the cart. It's how the **Cart Flyout** behaves.

**Push** slides the cart in and moves the page content 440 px to the left to make room. There's no scrim, and the page can still be used. The panel drops its shadow for a left border, so it reads as part of the layout.

On a phone, 600 px wide or less, the cart fills the screen in both modes. Push stops moving the content there, because there's no room to push it aside.

Push is the recommended behavior and the default on this page. Since the page stays usable, a group booker can keep comparing hotels and adding rooms while the cart is open.

The gray strip across the top is a demo control and isn't part of the screen. It flips between the two behaviors and opens or closes the cart. The \`behavior\` control does the same.

## Implementation
\`CartBehavior.vue\`. Props: \`behavior\` (\`overlay\` or \`push\`, default \`push\`), \`open\` (default true), \`cart\` and \`brand\`. The nav and the cart panel are rebuilt inside this file and don't use \`GlobalNav\` or \`CartFlyout\`, so that the demo can own the wrapper both behaviors need. The cart body is the shared \`CartReview\`, and the page behind it is \`HotelListPage\` in its group flow. The clock in the footer is fixed text and doesn't count down.
` } } },
  argTypes: {
    behavior: { control: 'inline-radio', options: ['overlay', 'push'], description: 'Overlay (scrim) vs Push (shifts page left).' },
    open: { control: 'boolean', description: 'Start with the cart open.' },
  },
  args: { behavior: 'push', open: true, cart: holdCart },
  render: (args) => ({
    components: { CartBehavior },
    setup: () => ({ args }),
    template: `<cart-behavior v-bind="args" />`,
  }),
}

/** Push: the cart moves the Browse Hotels content to the left. This is the recommended behavior. */
export const Push = { name: 'Push (shifts page left)', args: { behavior: 'push' } }

/** Overlay: the cart sits over a scrim, and the page underneath stays where it is. */
export const Overlay = { name: 'Overlay (scrim)', args: { behavior: 'overlay' } }
