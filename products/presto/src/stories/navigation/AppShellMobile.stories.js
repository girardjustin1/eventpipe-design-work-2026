// APP SHELL / Mobile — the mobile-optimized app shell, consolidated in one folder.
// Reuses the REAL Global Nav story at phone width (Contact Us + Manage Booking
// collapse into the hamburger; only the brand + cart icon stay in the bar).
import { Mobile as NavMobile } from './GlobalNav.stories.js'

export default {
  title: 'Design System/App Chrome/Mobile',
  id: 'presto-booking-app-shell-mobile',
  tags: ['mobile'],
  parameters: { layout: 'fullscreen' },
}

/** The Global Nav at 390 px: the condensed bar and its menu button. */
export const GlobalNav = { ...NavMobile, name: 'Global Nav' }
