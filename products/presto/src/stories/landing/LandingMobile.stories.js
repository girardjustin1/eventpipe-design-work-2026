// LANDING PAGE / Mobile — the mobile-optimized landing experience, consolidated
// in one folder. These reuse the REAL landing stories (no duplication) but open
// at phone width (390) so you see the mobile treatment directly:
//   • shortened hero matching the /hotels hero's text + logo scale
//   • booking widget with full-screen date + travelers dialogs (tap to open)
import { CoreBookingWidget } from './BookReservation.stories.js'

export default {
  title: 'User Journey/01 · Landing/Mobile',
  id: 'presto-booking-landing-page-mobile',
  tags: ['mobile'],
  parameters: { layout: 'fullscreen' },
}

// Reuse an existing story but force the mobile viewport on the canvas.
const mobile = (story, name) => ({ ...story, name, globals: { viewport: { value: 'mobile' } } })

/** The landing page with the Core Booking Widget at 390 px wide. Tap the date or
 *  travelers field to open it full screen. */
export const LandingPage = mobile(CoreBookingWidget, 'Landing Page')
