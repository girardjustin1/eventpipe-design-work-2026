// COMPONENTS / Media & Visuals / Display Ad — advertising slot placeholders
// (dotted brand boxes labeled with their dimensions). Sizes are placement-
// specific: 340×215 on the Landing Page; 160×600 / 160×320 / 120×600 in the
// Browse Hotels right-hand rail.
import DisplayAd from '../../components/DisplayAd.vue'

export default {
  title: 'Design System/Components/Media & Visuals/Display Ad',
  id: 'presto-booking-components-media-visuals-display-ad',
  component: DisplayAd,
  tags: ['autodocs'],
  argTypes: {
    width: { control: 'number' },
    height: { control: 'number' },
    label: { control: 'text' },
  },
  parameters: { docs: { description: { component: `
## Overview
This is a stand-in for an ad. It marks where an ad slot goes on the Landing Page and in the right rail of Browse Hotels, and how big that slot is.

## Design
It's a dotted box in the brand color, and the label inside reads out its own size, "Display Ad 340x215" for the default. Change the \`width\` or the \`height\` and the label follows, or set \`label\` to write your own.

The sizes belong to their placements.

| Size | Used on |
| --- | --- |
| **340×215** | Landing Page (ad row) |
| **160×600** | Browse Hotels, right rail (wide skyscraper) |
| **160×320** | Browse Hotels, right rail (half skyscraper) |
| **120×600** | Browse Hotels, right rail (skyscraper) |

The Landing Page shows a row of three by default. Browse Hotels shows one ad at a time, in a right-hand column that's exactly as wide as the ad, and if no ad size is passed the column isn't there at all.

## Implementation
\`DisplayAd.vue\`. Props: \`width\` (default 340), \`height\` (default 215) and \`label\`. The box has \`role="img"\`, and its \`aria-label\` is the same text as the label you can see.
` } } },
}

const one = (w, h) => () => ({ components: { DisplayAd }, setup: () => ({ w, h }), template: '<display-ad :width="w" :height="h" />' })

/** 340×215: the Landing Page ad. */
export const Landing = { name: '340×215 (Landing Page)', render: one(340, 215) }

/** 160×600: Browse Hotels right rail (wide skyscraper). */
export const WideSkyscraper = { name: '160×600', render: one(160, 600) }

/** 160×320: Browse Hotels right rail (half skyscraper). */
export const HalfSkyscraper = { name: '160×320', render: one(160, 320) }

/** 120×600: Browse Hotels right rail (skyscraper). */
export const Skyscraper = { name: '120×600', render: one(120, 600) }

/** The three Browse Hotels rail sizes stacked: 160×600, 160×320 and 120×600. The page itself shows one at a time. */
export const BrowseRail = {
  name: 'Browse Hotels Rail',
  render: () => ({
    components: { DisplayAd },
    template: `<div style="display:flex;flex-direction:column;gap:20px;align-items:center;width:200px">
      <display-ad :width="160" :height="600" />
      <display-ad :width="160" :height="320" />
      <display-ad :width="120" :height="600" />
    </div>`,
  }),
}

/** All ad sizes side by side. */
export const AllSizes = {
  render: () => ({
    components: { DisplayAd },
    template: `<div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap">
      <display-ad :width="340" :height="215" />
      <display-ad :width="160" :height="600" />
      <display-ad :width="160" :height="320" />
      <display-ad :width="120" :height="600" />
    </div>`,
  }),
}
