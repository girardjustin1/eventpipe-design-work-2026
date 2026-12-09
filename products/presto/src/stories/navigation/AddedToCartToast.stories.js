// APP SHELL / Added To Cart — the compact "Added to cart" confirmation that
// drops from the nav cart icon after a room is added.
import { ref } from 'vue'
import { loadImagery } from '../../lib/imagery'
import AddedToCartToast from '../../components/AddedToCartToast.vue'

const useImg = (cat, seed) => {
  const img = ref('')
  loadImagery().then((lib) => { const arr = lib[cat] || lib.rooms || []; if (arr[seed]) img.value = arr[seed].url })
  return img
}

export default {
  title: 'Design System/App Chrome/Added To Cart',
  id: 'presto-booking-app-shell-added-to-cart',
  // Shown under Edge Cases (src/stories/edge-cases/) so each edge case has one home.
  excludeStories: ['NoPhoto'],
  component: AddedToCartToast,
  tags: ['autodocs'],
  parameters: { layout: 'centered', docs: { description: { component: `
## Overview
When a room goes into the cart, this is the small card that says so. It names the room type and the hotel, there's a photo of the hotel beside them, and under that the guest gets two buttons, **View cart** and **Go to checkout**.

## Design
The card is built to hang under the cart icon in the Global Nav, which is why there's a notch on its top edge pointing up. It doesn't place itself, though, and it doesn't decide when to appear. The host does both.

Phones are the awkward case. The card is centered there, so a notch at a fixed offset ends up under the menu button and not the cart. So there's a \`notch-right\` prop: the host measures from the card's right edge to the cart button and passes that in, and the notch moves to match.

By default the card stays up. If the host sets \`auto-dismiss\` to a number of milliseconds, the card emits \`dismiss\` when that time is up, but it's still the host that takes it down.

If there's no photo you get a bed icon on a gray tile, and that state has its own page under Edge Cases.

## Implementation
\`AddedToCartToast.vue\`. Props: \`heading\` (default "Added to cart"), \`room-type\`, \`hotel\`, \`image\`, \`auto-dismiss\` (default 0) and \`notch-right\`. It emits \`view-cart\`, \`checkout\` and \`dismiss\`. The card is 360 px wide, or 92% of the viewport where that's narrower, and the markup is a \`role="status"\` region with \`aria-live="polite"\`.

In this Storybook it's only on this page and its Edge Cases page, and no journey page mounts it.
` } } },
}

/** With a hotel photo. */
export const Default = {
  name: 'Added to Cart',
  render: () => ({
    components: { AddedToCartToast },
    setup: () => ({ img: useImg('exterior', 2) }),
    template: `<added-to-cart-toast room-type="Urban King" hotel="The Concord Hotel Convention Center" :image="img" />`,
  }),
}

/** No photo available. The card falls back to a bed icon on a gray tile. */
export const NoPhoto = {
  name: 'No Photo (icon)',
  render: () => ({
    components: { AddedToCartToast },
    template: `<added-to-cart-toast room-type="Double Queen" hotel="Embassy Suites Downtown" />`,
  }),
}
