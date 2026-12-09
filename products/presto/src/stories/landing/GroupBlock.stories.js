// LANDING PAGE / Group Block — the fully composed landing page for the group
// block flow, shown with each Booking Widget state:
//   Teams Booking Widget (Registered Team(s) field) and Core Booking Widget
//   (generic search, no team field).
import LandingPage from '../../components/LandingPage.vue'

export default {
  title: 'User Journey/01 · Landing/Group Block',
  id: 'presto-booking-landing-page-group-block',
  component: LandingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
The event **Landing Page** for the **Group Block** flow. From the top: Global Nav, Hero, Booking Widget, event description, Display Ads and Footer.

## Design
The two stories show the two widget states:
- **Teams Booking Widget** has the team field (\`showTeams\` on).
- **Core Booking Widget** has no team field, for a generic group search.

On the live page the widget's **Booking Type** starts blank, so the guest picks a booking type first. These stories preselect **Hold Rooms for Group or Team** (\`bookingType="group"\`) to show that state: Check-in - Check-out and **Rooms Needed** in place of Travelers, and on the Teams widget, **Registered Team(s)**.

Here \`mode="group"\` only sets the cart mode the Global Nav receives (\`hold\`), and the landing page hides the cart.
` } } },
}

/** The landing page with the Teams Booking Widget (team field shown). */
export const TeamsBookingWidget = {
  name: 'Teams Booking Widget',
  render: () => ({ components: { LandingPage }, template: '<landing-page mode="group" booking-type="group" :show-teams="true" />' }),
}

/** The landing page with the Core Booking Widget (no team field). */
export const CoreBookingWidget = {
  name: 'Core Booking Widget',
  render: () => ({ components: { LandingPage }, template: '<landing-page mode="group" booking-type="group" :show-teams="false" />' }),
}
