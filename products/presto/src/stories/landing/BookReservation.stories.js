// LANDING PAGE / Book Reservation — the fully composed landing page for the
// individual reservation flow, shown with each Booking Widget state:
//   Teams Booking Widget (Registered Team(s) field) and Core Booking Widget
//   (generic hotel search, no team field).
import LandingPage from '../../components/LandingPage.vue'

export default {
  title: 'User Journey/01 · Landing/Book Reservation',
  id: 'presto-booking-landing-page-book-reservation',
  component: LandingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
The event **Landing Page** for the **Book Reservation** flow. From the top: Global Nav, Hero, Booking Widget, event description, Display Ads and Footer.

## Design
The two stories show the two widget states:
- **Teams Booking Widget** has the team field (\`showTeams\` on).
- **Core Booking Widget** has no team field, for a generic hotel search.

On the live page the widget's **Booking Type** starts blank, so the guest picks Book Reservations or Hold Rooms for Group or Team first. These stories preselect **Book Reservations** (\`bookingType="reservations"\`) to show that state: Check-in - Check-out and Travelers, and on the Teams widget, **Registered Team Name**.

Here \`mode="reservations"\` only sets the cart mode the Global Nav receives, and the landing page hides the cart.
` } } },
}

/** The landing page with the Teams Booking Widget (team field shown). */
export const TeamsBookingWidget = {
  name: 'Teams Booking Widget',
  render: () => ({ components: { LandingPage }, template: '<landing-page mode="reservations" booking-type="reservations" :show-teams="true" />' }),
}

/** The landing page with the Core Booking Widget (no team field). */
export const CoreBookingWidget = {
  name: 'Core Booking Widget',
  render: () => ({ components: { LandingPage }, template: '<landing-page mode="reservations" booking-type="reservations" :show-teams="false" />' }),
}
