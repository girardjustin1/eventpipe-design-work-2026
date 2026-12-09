// Sample event campaign: see _campaigns.js for its values and Overview.mdx for what a theme sets.
import { CAMPAIGNS } from './_campaigns.js'
import { stories } from './_factory.js'

const s = stories(CAMPAIGNS.kestrelField)

export default {
  title: 'Design System/Event Themes/Kestrel Field Air & Space Expo',
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: 'A trade expo, booked through Skyway Group Housing. An invented sample event.' } },
  },
}

export const Landing = s.Landing
export const BrowseHotels = s.BrowseHotels
export const MobileLanding = s.MobileLanding
export const MobileBrowseHotels = s.MobileBrowseHotels
