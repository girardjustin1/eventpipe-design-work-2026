// FOUNDATIONS / Hero Banner — one default banner asset used across page contexts.
// The image is bundled from /background-img so it renders in local dev and the
// deployed (subpath) build alike. The overlay shows only the event name and the
// event date range — no eyebrow / subtext.
import defaultBg from '../../../background-img/defaultBackgroundImage.png'
import epLogoWhite from '../../assets/eventpipe logos/eventpipe-logo-fff.svg'

// Sample event content (name + formatted date range).
const EVENT_NAME = 'Summer Soccer Classic 2027'
const EVENT_DATES = 'Wed, 6/16/2027 - Sat, 6/19/2027'

export default {
  title: 'Design System/Components/Media & Visuals/Hero Banner',
  id: 'presto-booking-components-media-visuals-hero-banner',
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
The hero banner is the band across the top of the Landing Page and the Browse Hotels listings. It names the event and gives its dates.

## Design
One default image sits behind every banner, \`background-img/defaultBackgroundImage.png\`, darkened by a 50% black scrim. Centered on top are the EventPipe logo in white, the event name and the date range, written like \`Wed, 6/16/2027 - Sat, 6/19/2027\`. There's no eyebrow and no subtext.

The size changes with the page.

| Story | Dimensions | Used on |
| --- | --- | --- |
| **Landing Page** | 1592×400 | Landing Page |
| **Hotel Listings** | 1440×200 | Browse Hotels listings |

The listings banner keeps a 1440 to 200 ratio, and at phone width that would squeeze it to about 54 px. So it has a 150 px minimum height, which keeps the name and dates readable, and the **Mobile** story shows it.

## Implementation
The examples on this page are plain markup with inline styles. The page components (\`LandingPage.vue\`, \`HotelListPage.vue\` and the two team pages) import the same image and use the same scrim. The landing and listing pages take a \`heroImage\` prop, and an empty value keeps the default image.
` } } },
}

const scrim = 'linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5))'
const bg = (url, extra = {}) => ({
  position: 'relative', backgroundColor: '#000', color: '#fff', overflow: 'hidden',
  backgroundImage: `${scrim}, url(${url})`,
  backgroundSize: 'cover', backgroundPosition: 'center',
  display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...extra,
})

/** Landing page hero (1592×400): the event name and its date range. */
export const LandingPage = {
  name: 'Landing Page',
  render: () => ({
    setup: () => ({ style: { ...bg(defaultBg), minHeight: '400px' }, EVENT_NAME, EVENT_DATES, epLogoWhite }),
    template: `
      <section :style="style">
        <div style="padding:0 24px; max-width:760px">
          <img :src="epLogoWhite" alt="EventPipe" style="height:44px;width:auto;display:block;margin:0 auto 18px" />
          <div class="text-h3" style="font-weight:700; line-height:1.1; margin:0">{{ EVENT_NAME }}</div>
          <div class="text-h6" style="font-weight:400; margin-top:10px">{{ EVENT_DATES }}</div>
        </div>
      </section>`,
  }),
}

/** Hotel listings banner (1440×200): the event name and its date range. On narrow
 *  screens the 1440/200 ratio would collapse below the content height, so a
 *  minHeight keeps the name + dates readable (see the Mobile story). */
export const HotelListings = {
  name: 'Hotel Listings',
  render: () => ({
    setup: () => ({ style: { ...bg(defaultBg), width: '100%', aspectRatio: '1440 / 200', minHeight: '150px' }, EVENT_NAME, EVENT_DATES, epLogoWhite }),
    template: `
      <section :style="style">
        <div style="padding:0 24px; max-width:760px">
          <img :src="epLogoWhite" alt="EventPipe" style="height:30px;width:auto;display:block;margin:0 auto 12px" />
          <div class="text-h5" style="font-weight:700; line-height:1.15; margin:0">{{ EVENT_NAME }}</div>
          <div class="text-body1" style="margin-top:6px">{{ EVENT_DATES }}</div>
        </div>
      </section>`,
  }),
}

/** Mobile (390px): the listings banner keeps a readable min-height instead of
 *  collapsing to the ~54px its 1440/200 ratio would give at phone width. */
export const Mobile = {
  name: 'Mobile (390)',
  tags: ['mobile'],
  globals: { viewport: { value: 'mobile', isRotated: false } },
  render: () => ({
    setup: () => ({ style: { ...bg(defaultBg), width: '100%', aspectRatio: '1440 / 200', minHeight: '150px' }, EVENT_NAME, EVENT_DATES, epLogoWhite }),
    template: `
      <section :style="style">
        <div style="padding:0 20px; max-width:760px">
          <img :src="epLogoWhite" alt="EventPipe" style="height:26px;width:auto;display:block;margin:0 auto 10px" />
          <div class="text-h6" style="font-weight:700; line-height:1.2; margin:0">{{ EVENT_NAME }}</div>
          <div class="text-body2" style="margin-top:6px">{{ EVENT_DATES }}</div>
        </div>
      </section>`,
  }),
}
