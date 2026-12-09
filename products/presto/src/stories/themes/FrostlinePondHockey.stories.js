// Sample event campaign: see _campaigns.js for its values and Overview.mdx for what a theme sets.
import { CAMPAIGNS } from './_campaigns.js'
import { stories } from './_factory.js'

const s = stories(CAMPAIGNS.frostline)

export default {
  title: 'Design System/Event Themes/Frostline Pond Hockey Invitational',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'Pond hockey, booked through Northpine Team Travel. An invented sample event.' } },
  },
}

export const Landing = s.Landing
export const BrowseHotels = s.BrowseHotels
export const MobileLanding = s.MobileLanding
export const MobileBrowseHotels = s.MobileBrowseHotels
