// NAVIGATION / Global Nav / Group Block — the nav with the group-block (hold)
// cart fly-out: rooms grouped by type with per-night − / + steppers.
import GlobalNav from '../../components/GlobalNav.vue'
import { holdCart } from './GlobalNav.stories.js'

export default {
  title: 'Design System/App Chrome/Global Nav & Cart/Group Block',
  id: 'presto-booking-app-shell-global-nav-cart-group-block',
  component: GlobalNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
Here's the Global Nav as it is on a group block, with the cart flyout open. This is the one flow where the nav shows a cart button without being told to.

## Design
The flyout lists each held hotel as a row that opens to its rooms and nights, and for every night it shows how many rooms are held and the rate. A room can be edited or removed. "Add another hotel" sits under the list.

The cart button shows a red dot once the cart holds rooms. It isn't a count, because an exact number is too complex to keep accurate.

The footer has the "Time left to book" countdown and **Go to checkout**, and there's no total on the button since a group block is held and not charged.

## Implementation
It's \`GlobalNav.vue\` with \`cart-mode="hold"\`. The example passes \`open-cart\`, so the flyout is open on load, and its cart data is \`holdCart\`, the same object the **Hold Cart** example on the Book Reservation page uses.
` } },
  },
}

/** Group or team room hold, with the hold flyout open on load. */
export const Cart = {
  render: () => ({
    components: { GlobalNav },
    setup: () => ({ cart: holdCart }),
    template: `<global-nav brand="Soccer League" cart-mode="hold" :cart="cart" :open-cart="true" />`,
  }),
}
