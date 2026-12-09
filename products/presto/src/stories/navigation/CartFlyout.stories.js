// APP SHELL / Cart Flyout — the right-side slide-over cart. Shows the empty state
// (no rooms held yet) and a populated group-block hold.
import { ref } from 'vue'
import CartFlyout from '../../components/CartFlyout.vue'

export default {
  title: 'Design System/App Chrome/Cart Flyout',
  id: 'presto-booking-app-shell-cart-flyout',
  // Shown under Edge Cases (src/stories/edge-cases/) so each edge case has one home.
  excludeStories: ['Empty'],
  component: CartFlyout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: `
## Overview
Open the cart from the Global Nav and this is the panel that slides in from the right. It tells the guest what's being held and how long the hold has left, and it has the button to checkout.

## Design
The flyout itself is only the frame, which is to say the scrim, the top bar and the footer. The list inside is **CartReview**, and that same body turns up again on the Review order step of checkout.

On a group block each hotel is a row, and the row opens to show its rooms and their nights. Every room has an edit button and a remove button, but there aren't any quantity steppers in here. In the footer there's the "Time left to book" clock with a line under it that gets shorter as the time runs down, and then **Go to checkout**. That button shows no total because a group block is held and not charged.

When there's nothing in the cart you get an empty state instead: a cart icon, "Add rooms to start a cart" and a **Browse hotels** button. The flyout switches to it the moment the guest removes the last room, too. It has its own page under Edge Cases.

The top bar holds the close button and a menu that has one item in it, Clear Cart. There's a "Your Cart" title as well, but it only fades in once the list has been scrolled.

## Implementation
\`CartFlyout.vue\`, opened and closed with \`v-model\`. Props: \`mode\` (this page uses \`hold\`), \`cart\` and \`currency\`. It emits \`update:count\`, \`browse\` and \`edit-room\`, and the last two close the flyout as well. The navigating is left to the host.

The panel is 500 px wide and capped at 92% of the viewport, and at 600 px or less it goes full width. It's a \`role="dialog"\` element labeled "Cart", and clicking the scrim closes it. The countdown starts from \`cart.heldSeconds\` and only runs while the flyout is open. On a docs page the flyout renders inside its example box, so it doesn't cover the page.
` } } },
}

const holdCart = {
  heldSeconds: 372,
  hotels: [
    { name: 'Embassy Suites Chicago Downtown', imageCategories: ['suites', 'rooms'], seed: 0, rooms: [
      { type: 'Two-Room Suite King', summary: '1 King Bed · Sleeps 4', nights: [{ date: 'Tue, Jun 23', qty: 4, roomsLeft: 6, price: 269 }, { date: 'Wed, Jun 24', qty: 1, roomsLeft: 5, price: 299 }] },
    ] },
    { name: 'The Concord Hotel', imageCategories: ['lobby', 'rooms'], seed: 2, rooms: [
      { type: 'King Studio', summary: '1 King Bed · Sleeps 2', price: 165, nights: [{ date: 'Tue, Jun 23', qty: 1, roomsLeft: 6 }] },
    ] },
  ],
}

/** Empty cart: the group-block empty state. "Browse hotels" emits `browse`. */
export const Empty = {
  name: 'Empty',
  render: () => ({
    components: { CartFlyout },
    setup: () => ({ open: ref(true), cart: {} }),
    template: `<cart-flyout v-model="open" mode="hold" :cart="cart" @browse="open = false" />`,
  }),
}

/** A group-block hold with rooms in it: the held rooms, the countdown and the checkout button. */
export const WithRooms = {
  name: 'With Rooms',
  render: () => ({
    components: { CartFlyout },
    setup: () => ({ open: ref(true), cart: holdCart }),
    template: `<cart-flyout v-model="open" mode="hold" :cart="cart" />`,
  }),
}
