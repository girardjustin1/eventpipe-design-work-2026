// NAVIGATION / Global Nav — the app's white top bar (logo + Manage Booking +
// cart icon) whose cart opens a right-side fly-out order summary.
// The fly-out has two data modes: a group/team room hold and a single
// hotel reservation. Accents use the DS primary (navy); the held timer
// counts down live and the cart badge tracks the live selection.
import GlobalNav from '../../components/GlobalNav.vue'

// "Hold Rooms for Group or Team" cart — collapsible hotels → rooms → day steppers.
export const holdCart = {
  heldSeconds: 372, // 06:12
  taxRate: 0.12,
  feePerNight: 30, // property fee per room-night
  hotels: [
    {
      name: 'Embassy Suites Chicago Downtown',
      imageCategories: ['suites', 'rooms'],
      seed: 0,
      rooms: [
        { type: 'Two-Room Suite King', summary: '1 King Bed · Sleeps 4', price: 269, nights: [
          { date: 'Tue, Jun 23', qty: 4, roomsLeft: 6 },
          { date: 'Wed, Jun 24', qty: 1, roomsLeft: 5 },
        ] },
        { type: 'Two-Room Suite Double', summary: '2 Queen Beds · Sleeps 4', price: 289, nights: [
          { date: 'Tue, Jun 23', qty: 1, roomsLeft: 5 },
          { date: 'Wed, Jun 24', qty: 1, roomsLeft: 4 },
        ] },
      ],
    },
    {
      name: 'The Concord Hotel',
      imageCategories: ['lobby', 'rooms'],
      seed: 2,
      rooms: [
        { type: 'King Studio', summary: '1 King Bed · Sleeps 2', price: 165, nights: [
          { date: 'Tue, Jun 23', qty: 1, roomsLeft: 6 },
        ] },
        { type: 'Double Queen', summary: '2 Queen Beds · Sleeps 4', price: 185, nights: [
          { date: 'Tue, Jun 23', qty: 1, roomsLeft: 3 },
        ] },
      ],
    },
  ],
}

// "Hotel Reservation" cart — held countdown, rich reservation summary.
export const reserveCart = {
  hotel: { name: 'The Concord Hotel', address: '750 Tremont St, Boston, MA 02118' },
  heldSeconds: 895, // 14:55
  imageCategories: ['suites', 'rooms', 'lobby', 'pool', 'dining'],
  seed: 1,
  checkIn: { date: '06/23/2026', time: '4:00pm' },
  checkOut: { date: '06/24/2026', time: '11:00am' },
  nights: 1,
  highlights: [
    { icon: 'kitchen', label: 'Kitchen' },
    { icon: 'ac_unit', label: 'Air conditioning' },
    { icon: 'microwave', label: 'Microwave' },
  ],
  roomType: 'Aparthotel',
  bedConfig: '1 King Bed and 1 Queen Sofa Bed',
  sleeps: 2,
  amenities: [{ icon: 'wifi', label: 'Free WiFi' }],
  priceDetails: {
    nights: 1,
    rooms: 1,
    rate: 164.78,
    subtotal: 164.78,
    taxes: 47.53,
    propertyFee: 110.0,
    total: 322.31,
  },
  roomsLeft: 1,
}

// "Multiple Room Reservations" cart — several booked hotels → rooms → per-night
// rows (date + nightly rate). Same hierarchy as hold, but each night is a fixed
// booking with no quantity selector.
export const reservationsCart = {
  heldSeconds: 895,
  taxRate: 0.12,
  feePerNight: 0,
  hotels: [
    {
      name: 'Hilton Orlando Lake Buena Vista',
      imageCategories: ['suites', 'rooms'], seed: 0,
      rooms: [
        { type: 'King Bedroom', summary: '1 King Bed · Sleeps 2', price: 301, nights: [
          { date: 'Tue, Jun 23', price: 301 },
          { date: 'Wed, Jun 24', price: 301 },
          { date: 'Thu, Jun 25', price: 319 },
        ] },
        { type: 'Double Queen Bedroom', summary: '2 Queen Beds · Sleeps 4', price: 363, nights: [
          { date: 'Tue, Jun 23', price: 363 },
          { date: 'Wed, Jun 24', price: 363 },
        ] },
      ],
    },
    {
      name: 'Omni Orlando Resort',
      imageCategories: ['lobby', 'rooms'], seed: 2,
      rooms: [
        { type: 'Studio Suite', summary: '1 King Bed + Sofa · Sleeps 3', price: 401, nights: [
          { date: 'Tue, Jun 23', price: 401 },
          { date: 'Wed, Jun 24', price: 401 },
          { date: 'Thu, Jun 25', price: 429 },
          { date: 'Fri, Jun 26', price: 459 },
        ] },
      ],
    },
    {
      name: 'Marriott Downtown',
      imageCategories: ['exterior', 'suites'], seed: 4,
      rooms: [
        { type: 'King Room', summary: '1 King Bed · Sleeps 2', price: 289, nights: [
          { date: 'Fri, Jun 26', price: 289 },
          { date: 'Sat, Jun 27', price: 309 },
        ] },
      ],
    },
  ],
}

export default {
  title: 'Design System/App Chrome/Global Nav & Cart/Book Reservation',
  id: 'presto-booking-app-shell-global-nav-cart-book-reservation',
  component: GlobalNav,
  // holdCart / reserveCart / reservationsCart are shared cart DATA (also imported
  // by the Group Block story), not stories.
  // 'Mobile' is relocated to the Design System/App Chrome/Mobile folder (AppShellMobile.stories.js).
  excludeStories: ['holdCart', 'reserveCart', 'reservationsCart', 'Mobile'],
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
The Global Nav is the white bar across the top of the booking site. It carries the brand name, a Contact Us link, a Manage Booking button and, on a group block, the cart.

## Design
The cart button only shows on the group-block flow. The other two flows, a single reservation and multiple reservations, book directly and have no running cart, so the nav leaves the button out. The **Reserve Cart** and **Reservations Cart** examples force it on with \`show-cart\`, to document the flyout in those modes.

On a group block the button shows a plain red dot once the cart holds rooms. It isn't a count, because an exact number is too complex to keep accurate. The other modes keep a numbered badge.

The bar is 72 px tall, and its text and outlines are the brand navy (\`--ds-color-text-brand\`, Navy 900, #01113E). Clicking the cart slides the **Cart Flyout** in from the right. What the flyout shows depends on \`cart-mode\`.

| \`cart-mode\` | Flow | What the flyout shows |
| --- | --- | --- |
| \`hold\` | Group block | Hotels that open to rooms and nights. Each room has edit and remove buttons, and each night shows the rooms held and the rate. "Add another hotel" follows the list. The checkout button has no total. |
| \`reserve\` | One reservation | A photo carousel, the hotel, check-in and check-out, property highlights, the room, and a Price details card with a total. |
| \`reservations\` | Several reservations | Hotels that open to rooms and per-night rows of date and rate, with no quantity control, then a Price details card with a total. |

All three end with the "Time left to book" countdown and **Go to checkout**.

At 600 px wide or less the bar drops to 60 px. Contact Us and Manage Booking move into a menu button, and the brand and the cart stay in the bar. The **Mobile** page under App Chrome shows it at 390 px.

There's a minimal version too, set with \`minimal\`: the brand, centered, and nothing else. The checkout pages use it.

## Implementation
\`GlobalNav.vue\`. Props: \`brand\`, \`contact-label\`, \`contact-info\`, \`manage-label\`, \`cart-mode\`, \`cart\`, \`show-cart\` (\`'auto'\`, true or false), \`open-cart\` and \`minimal\`. It emits \`manage\` and \`contact\`. The cart stays closed until its button is clicked, and the examples here pass \`open-cart\` so the flyout is open on load. The phone layout is a CSS media query at 600 px. Contact Us opens a Quasar QMenu with hours, a phone number and an email address.
` } },
  },
}

/** Group or team room hold cart, shown open. */
export const HoldCart = {
  name: 'Hold Cart',
  render: () => ({
    components: { GlobalNav },
    setup: () => ({ cart: holdCart }),
    template: `<global-nav brand="Soccer League" cart-mode="hold" :cart="cart" :open-cart="true" />`,
  }),
}

/** Single hotel reservation cart, shown open. Kept as a component reference:
 *  the Book Reservation flow pages show no cart button, so this demo forces it
 *  on to document the cart flyout itself. */
export const ReserveCart = {
  name: 'Reserve Cart',
  render: () => ({
    components: { GlobalNav },
    setup: () => ({ cart: reserveCart }),
    template: `<global-nav brand="Soccer League" cart-mode="reserve" :cart="cart" :show-cart="true" :open-cart="true" />`,
  }),
}

/** Multiple room reservations cart, shown open. It is forced on for the demo:
 *  the Multiple Reservations flow itself shows no cart button. */
export const ReservationsCart = {
  name: 'Reservations Cart',
  render: () => ({
    components: { GlobalNav },
    setup: () => ({ cart: reservationsCart }),
    template: `<global-nav brand="Soccer League" cart-mode="reservations" :cart="cart" :show-cart="true" :open-cart="true" />`,
  }),
}

/** Mobile, 390 px. Contact Us and Manage Booking move into the menu button,
 *  and the brand and the cart stay in the bar. Tap the menu button to see
 *  them. */
export const Mobile = {
  name: 'Mobile (390)',
  tags: ['mobile'],
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: () => ({
    components: { GlobalNav },
    setup: () => ({ cart: holdCart }),
    template: `<global-nav brand="Soccer League" cart-mode="hold" :cart="cart" />`,
  }),
}
