// Builds the four stories each sample theme has: the landing page and the hotel
// list, on a desktop and on a phone. The pages are the library's own; a theme
// only passes its values in and sets the brand color variables around them.
import LandingPage from '../../components/LandingPage.vue'
import HotelListPage from '../../components/browse/HotelListPage.vue'
import PageFrame from '../../components/PageFrame.vue'
import { themeVars } from './_themes.js'

const landing = (t) => () => ({
  components: { LandingPage },
  setup: () => ({ t, vars: themeVars(t) }),
  template: `
    <div :style="vars">
      <landing-page mode="reservations" :show-teams="false"
        :brand="t.brand" :event-name="t.eventName" :event-dates="t.eventDates"
        :hero-image="t.banner" :hero-logo="t.logo" :hero-logo-alt="t.eventName"
        :intro="t.intro" :benefits="t.benefits" :attending="t.attending"
        :event-info="t.eventInfo" :closing="t.closing" />
    </div>`,
})

const browse = (t) => () => ({
  components: { PageFrame, HotelListPage },
  setup: () => ({ t, vars: themeVars(t) }),
  template: `
    <div :style="vars">
      <page-frame :brand="t.brand" cart-mode="reserve">
        <hotel-list-page flow="reserve" :show-teams="false"
          :event-name="t.eventName" :event-dates="t.eventDates"
          :cities="t.cities" :venue-label="t.venueLabel" :search-location="t.cities[0]" :search-dates="t.searchDates"
          :hero-image="t.banner" :hero-logo="t.logo" :hero-logo-alt="t.eventName" />
      </page-frame>
    </div>`,
})

const phone = { viewport: { value: 'mobile', isRotated: false } }

export const stories = (t) => ({
  Landing: { render: landing(t) },
  BrowseHotels: { render: browse(t) },
  MobileLanding: { tags: ['mobile'], globals: phone, render: landing(t) },
  MobileBrowseHotels: { tags: ['mobile'], globals: phone, render: browse(t) },
})
