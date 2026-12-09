// Sample event campaign: see _campaigns.js for its values and Overview.mdx for what a theme sets.
import { CAMPAIGNS } from './_campaigns.js'
import { stories } from './_factory.js'

const s = stories(CAMPAIGNS.redstone)

export default {
  title: 'Design System/Event Themes/Redstone Mesa Lacrosse Invitational',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Youth lacrosse, booked through Canyonline Travel. An invented sample event.' } },
  },
}

export const Landing = s.Landing
export const BrowseHotels = s.BrowseHotels
export const MobileLanding = s.MobileLanding
export const MobileBrowseHotels = s.MobileBrowseHotels
