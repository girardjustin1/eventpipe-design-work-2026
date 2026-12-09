// PATTERNS / Hotel Map — map-only listings view with price-pill markers.
import { ref } from 'vue'
import HotelMap from '../../components/HotelMap.vue'
import DsModal from '../../components/DsModal.vue'
import { getImages } from '../../lib/imagery'
import { mapHotels, eventLocation } from '../../components/browse/map-sample'

// Vary popup imagery across categories (instant local fallback set).
const cats = ['exterior', 'lobby', 'rooms', 'pool', 'dining', 'spa']
const img = (i) => (getImages(cats[i % cats.length])[0] || {}).url

// The shared Kansas City sample the Browse Hotels map reads (Overland Park
// area), with a photo and a placeholder details link added for the popups.
// One hotel has no reviews yet, to show the popup without a rating.
const hotels = mapHotels.map((h, i) => ({
  ...h,
  ...(i === 4 ? { rating: null, reviews: 0 } : {}),
  image: img(i),
  url: '#/hotels/' + h.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
}))

export default {
  title: 'User Journey/02 · Browse Hotels/Parts/Left Rail/Hotel Map',
  id: 'presto-booking-browse-hotels-components-left-rail-hotel-map',
  component: HotelMap,
  tags: ['autodocs'],
  argTypes: {
    zoom: { control: { type: 'range', min: 3, max: 18 } },
    height: { control: 'text' },
  },
  parameters: { docs: { description: { component: `
## Overview
**Hotel Map** plots hotel listings on a Google Map, one **price-pill marker** per
hotel. Clicking a pill selects it (inverts to the brand color) and opens a popup
card with photo, name, rating, and nightly price. The map auto-fits its bounds to
all pins.

**Key handling:** the Maps JS key comes from \`VITE_GOOGLE_MAPS_API_KEY\`
(gitignored \`.env\` locally; a GitHub Actions secret for the deployed build). When
no key is present the component renders a styled fallback instead of failing.

**Props:** \`hotels\` (with \`lat\`/\`lng\`/\`price\`/…), \`center\`, \`zoom\`, \`currency\`,
\`mapId\`, \`height\`.
` } } },
}

// The event/tournament venue (from the shared sample): a pulsing dot the map
// stays centered on.

/** Map with six Kansas City area hotels; price pills + click-to-open popup cards.
 *  A pulsing "event location" dot anchors the center of the viewport. */
export const Default = {
  render: () => ({ components: { HotelMap }, setup: () => ({ hotels, eventLocation }), template: '<hotel-map :hotels="hotels" :event-location="eventLocation" :zoom="13" height="560px" />' }),
}

/** A small result set (two hotels). */
export const FewListings = {
  render: () => ({ components: { HotelMap }, setup: () => ({ hotels: hotels.slice(0, 2) }), template: '<hotel-map :hotels="hotels" height="440px" />' }),
}

// --- Dense dataset to demonstrate clustering ---
const NAMES = ['The Westin', 'Hyatt Place', 'AC Hotel', 'Aloft', 'Cambria', 'Courtyard', 'Hampton Inn', 'Homewood Suites', 'Embassy Suites', 'Holiday Inn Express', 'Drury Inn', 'Fairfield Inn', 'Home2 Suites', 'Element', 'TownePlace Suites', 'SpringHill Suites', 'Hilton Garden Inn', 'Residence Inn', 'Sheraton', 'Renaissance']
let cid = 100
// Build `n` hotels in a tight pocket around a center so they cluster.
const pocket = (clat, clng, n) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2
  const r = 0.0006 + (i % 3) * 0.0004
  cid += 1
  return {
    id: String(cid), name: NAMES[cid % NAMES.length], location: 'Overland Park, KS',
    lat: clat + Math.sin(a) * r, lng: clng + Math.cos(a) * r,
    price: 180 + ((cid * 37) % 260), rating: 4 + (((cid * 13) % 10) / 10), reviews: 60 + (cid * 7) % 1500,
    image: img(cid % 6), url: '#/hotels/' + cid,
  }
})
const manyHotels = [
  ...pocket(38.9825, -94.6705, 7), // around the venue
  ...pocket(38.9770, -94.6800, 6), // west, toward Lenexa
  ...pocket(38.9885, -94.6635, 5), // north-east
  ...pocket(38.9930, -94.6480, 3), // farther east, toward Leawood
]

/** Many hotels grouped into black count bubbles; click a cluster to zoom in &
 *  expand it into individual price pills. */
export const Clustered = {
  render: () => ({ components: { HotelMap }, setup: () => ({ hotels: manyHotels, eventLocation }), template: '<hotel-map :hotels="hotels" :event-location="eventLocation" :zoom="13" height="560px" />' }),
}

/**
 * **Search radius**: a slider drives a circular search area centered on the
 * event location. The `searchRadius` (miles) draws a `google.maps.Circle` that
 * resizes live and auto-fits the map as you drag. Hotels stay visible; the
 * circle is purely a visual indicator of where the search is looking.
 */
export const SearchRadius = {
  render: () => ({
    components: { HotelMap },
    setup: () => ({ hotels: manyHotels, eventLocation, radius: ref(5) }),
    template: `
      <div>
        <div style="max-width:440px;margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">
            <label style="font-weight:600;color:var(--ds-color-text)">Search radius</label>
            <strong style="font-variant-numeric:tabular-nums;color:var(--ds-color-text)">{{ radius }} mi</strong>
          </div>
          <q-slider v-model="radius" :min="0.25" :max="25" :step="0.25" :label-value="radius + ' mi'" label color="dark" track-color="grey-4" />
        </div>
        <hotel-map :hotels="hotels" :event-location="eventLocation" :search-radius="radius" @update:search-radius="radius = $event" radius-unit="mi" :radius-min="0.25" :radius-step="0.25" :zoom="12" height="560px" />
      </div>`,
  }),
}

/**
 * **Map dialog**: a fullscreen "Expand map" modal that combines clustered hotel
 * listings, the pulsing event location, and the **search-radius** slider in the
 * header. Drag the slider to resize the radius circle live; zoom in to expand a
 * cluster into individual price pills.
 */
export const MapDialog = {
  name: 'Map Dialog',
  render: () => ({
    components: { HotelMap, DsModal },
    setup: () => ({ hotels: manyHotels, eventLocation, open: ref(true), radius: ref(5) }),
    template: `
      <div style="min-height:100vh;background:var(--ds-palette-neutral-100);padding:32px 24px">
        <button type="button" @click="open = true" style="display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 18px;border:1px solid var(--ds-color-border-bold);border-radius:10px;background:var(--ds-color-surface);color:var(--ds-color-text);font-weight:600;cursor:pointer;font-family:inherit">
          <q-icon name="open_in_full" size="18px" /> Expand map
        </button>

        <!-- DsModal owns the backdrop / card / header / close / ESC / scroll-lock.
             flush = edge-to-edge body so the map fills it; the slider floats over. -->
        <ds-modal v-model="open" title="Hotels near the venue"
          :subtitle="hotels.length + ' hotels · searching within ' + radius + ' mi'"
          aria-label="Hotels map" size="fullscreen" flush>
          <hotel-map :hotels="hotels" :event-location="eventLocation" :search-radius="radius" @update:search-radius="radius = $event" radius-unit="mi" :radius-min="0.25" :radius-step="0.25" :zoom="12" height="100%" cluster />
          <!-- Floating, shadowed search-radius control at the bottom center.
               Two-way bound: ⌘-scroll to zoom and the slider tracks the view. -->
          <div style="position:absolute;left:50%;bottom:24px;transform:translateX(-50%);z-index:5;width:min(440px,86%);background:var(--ds-color-surface);border:1px solid var(--ds-color-border);border-radius:var(--ds-radius-lg);box-shadow:0 10px 30px rgba(0,0,0,.22);padding:14px 22px 6px">
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:2px">
              <span style="font-weight:700;color:var(--ds-color-text)">Search radius</span>
              <strong style="color:var(--ds-color-text);font-variant-numeric:tabular-nums">{{ radius }} mi</strong>
            </div>
            <q-slider v-model="radius" :min="0.25" :max="25" :step="0.25" :label-value="radius + ' mi'" label color="dark" track-color="grey-4" />
          </div>
        </ds-modal>
      </div>`,
  }),
}
