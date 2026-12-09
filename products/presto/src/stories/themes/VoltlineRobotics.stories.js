// Sample event campaign: see _campaigns.js for its values and Overview.mdx for what a theme sets.
import { CAMPAIGNS } from './_campaigns.js'
import { stories } from './_factory.js'

const s = stories(CAMPAIGNS.voltline)

export default {
  title: 'Design System/Event Themes/Voltline Robotics Championship',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Student robotics, booked through Gridway Travel. An invented sample event.' } },
  },
}

export const Landing = s.Landing
export const BrowseHotels = s.BrowseHotels
export const MobileLanding = s.MobileLanding
export const MobileBrowseHotels = s.MobileBrowseHotels
