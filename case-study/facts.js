/* Every figure on the case-study pages comes from this file or from the live
 * Storybook index (see useCounts in ui.jsx). Nothing is typed into a page.
 * Each value says where it comes from, so it can be checked or corrected. */

// From eventpipe.com, read 8 December 2026. The company's own public figure.
export const COMPANY = {
  bookings: '$1 billion',
  bookingsSource: 'eventpipe.com',
}

// Merged pull requests in the two source repositories (52 each, both ending at #52).
export const WORK = {
  pullRequests: 104,
  year: 2026,
}

// Presto, the guest booking site. Counted from the library's own pages.
export const PRESTO = {
  steps: 6, // Landing, Browse Hotels, Hotel Details, Checkout, Confirmation, Manage Booking
  modes: 3, // Book Reservation, Group Block, Multiple Reservations
  phoneRange: '360 to 414 px', // the widths the booking site is designed to
  teamNameRounds: 3, // rounds of stakeholder feedback on Team Name Qualifiers
  teamNameTickets: 17, // tickets that work answered
  feeLimit: 3, // most fees a guest is ever shown
  prototype: './prototype/index.html', // the clickable booking prototype, built by pnpm build-prototype
}

// EventPipe Admin, the back office. Counted from the library's own sidebar.
export const ADMIN = {
  pages: 16, // admin pages rebuilt on the system (Admin Pages 01 to 17, no 13)
  requests: 8, // design requests built as working stories
  deleteOptions: 4, // placements compared for Delete Team (A to D)
  commsRequirements: 12, // requirements in Teams Management Communications, phase 2
  controlHeight: '40 px',
}

// The role. From Justin's resume and master profile (8 December 2026).
// The two speed figures are his own timings and mean exactly what the notes say.
export const ROLE = {
  title: 'Lead Product Designer',
  employment: 'Full-time, remote',
  dates: 'Feb 2024 to Dec 2026',
  departments: ['Executive team', 'Sales', 'Product', 'Engineering', 'Account representatives'],
  slideTemplates: 33, // slide design system, exports to editable Google Slides
}

// Banner Lab (Presto Brand Studio). From its repository and its pull-request history, as reported by that project's own session on 8 December 2026.
export const BANNER = {
  landing: '1440×400', // landing page banner
  hotel: '1440×240', // banner on the hotel listings and hotel details pages
  perSet: 3, // backgrounds Higgsfield returns for one request
  crops: 2, // sizes cut from each background
  looks: 7, // ways the logo is drawn for a dark banner, each scored for contrast
  pack: 4, // graphics in one export: the logo at two sizes, the banner at two sizes
  pullRequests: 25, // opened 21 October to 4 November 2026 (Justin's figure, 9 Dec 2026)
  merged: 24, // #5 was closed unmerged. Checked against the repo backup, 8 Dec 2026
  built: 'Oct 21 to Nov 4, 2026',
  tests: 160, // automated tests at the last pull request
}
