// CHECKOUT EXPERIENCE / Group Block / Hold Timer Pill — the floating countdown
// that keeps the group-block hold time visible across the whole workflow.
import HoldTimerPill from '../../components/HoldTimerPill.vue'

export default {
  title: 'User Journey/04 · Checkout/Group Block/Hold Timer Pill',
  id: 'presto-booking-checkout-experience-group-block-hold-timer-pill',
  // Shown under Edge Cases (src/stories/edge-cases/) so each edge case has one home.
  excludeStories: ['Urgent'],
  component: HoldTimerPill,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', docs: { description: { component: `
## Overview
On a group block, rooms are held from the moment the first one goes into the cart. This pill is the countdown for that hold. It is built to stay in one corner of the screen from Browse Hotels through Hotel Details to Checkout, so the guest can always see how long the rooms are held.

## Design
The pill doesn't keep its own time. The parent owns one shared timer and passes the remaining \`seconds\` on each tick. That is how the countdown survives a change of screen.

At 60 seconds or less the pill turns amber. The threshold is the \`urgent-at\` prop.

The clock has words next to it. By default they read "Time left to book" and "Rooms are held while the timer runs".

## Rules
- Group-block bookings only. The team checkout is a group-block flow too.
- One timer per booking, owned by the parent. Don't let each screen start its own.
- Keep the pill in the same corner on every screen of the flow.

## Implementation
\`HoldTimerPill.vue\`. Props: \`seconds\` (default 900), \`label\`, \`sub\`, \`position\` (one of four corners, default \`bottom-right\`), \`urgent-at\` (default 60) and \`running\`, which lets the pill count down by itself for a standalone demo. It emits \`expire\` when the count reaches zero. The markup is a \`role="status"\` region with \`aria-live="polite"\`.

In this Storybook the pill is mounted on the three checkout pages. The under-a-minute state has its own page under Edge Cases.
` } } },
  argTypes: {
    position: { control: 'select', options: ['bottom-right', 'bottom-left', 'top-right', 'top-left'] },
    seconds: { control: 'number' },
    running: { control: 'boolean' },
  },
}

/** Live countdown, bottom right, running down from 8 minutes. */
export const Default = {
  name: 'Hold Timer Pill',
  args: { seconds: 480, position: 'bottom-right', running: true },
}

/** Under a minute: the urgent (amber) treatment. */
export const Urgent = {
  name: 'Urgent (under a minute)',
  args: { seconds: 45, position: 'bottom-right', running: false },
}

/** Anchored bottom-left. */
export const BottomLeft = {
  name: 'Bottom Left',
  args: { seconds: 372, position: 'bottom-left', running: false },
}
