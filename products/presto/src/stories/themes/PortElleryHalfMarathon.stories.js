// Sample event campaign: see _campaigns.js for its values and Overview.mdx for what a theme sets.
import { CAMPAIGNS } from './_campaigns.js'
import { stories } from './_factory.js'

const s = stories(CAMPAIGNS.portEllery)

export default {
  title: 'Design System/Event Themes/Port Ellery Half Marathon',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'A half marathon, booked through Tidewater Group Travel. An invented sample event.' } },
  },
}

export const Landing = s.Landing
export const BrowseHotels = s.BrowseHotels
export const MobileLanding = s.MobileLanding
export const MobileBrowseHotels = s.MobileBrowseHotels
