// FOUNDATIONS / Palette: Tier-1 primitive hue ramps (--ds-palette-*)
import { ramps } from '../_tokens-data.js'

export default {
  id: 'eventpipe-admin-foundations-palette', title: 'Design System/Foundations/Palette',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: { docs: { description: { component: `
## Overview
The **primitive color palette**: 25 hue families built on Tailwind's color values,
each running from 50 to 950. **Navy** is the app chrome ramp and **Graphite** is
the neutral ramp. Brand blue, \`#2561FA\`, is not a ramp step: it is one role value
for the brand, links, focus and primary buttons, set in **Foundations / Colors**.
**Azure** is the nearest ramp.

## Rules
- Use a \`--ds-color-*\` role from **Foundations / Colors** before a raw step.

## Implementation
Exposed as CSS custom properties, for example \`var(--ds-palette-blue-700)\`.
` } } },
}

// Darker steps need light text when the step number is shown on the swatch.
const RAMP = `
  <div class="column" style="gap:28px">
    <div v-for="fam in ramps" :key="fam.family">
      <div class="text-subtitle1 q-mb-sm">{{ fam.family }}</div>
      <div class="row" style="flex-wrap:wrap;gap:8px">
        <div v-for="s in fam.steps" :key="s.step" style="width:88px">
          <div :style="{ background: s.hex, height: '60px', borderRadius: '8px', border: '1px solid rgba(0,0,0,.12)' }"></div>
          <div class="text-caption q-mt-xs" style="font-weight:600">{{ s.step }}</div>
          <div style="font-family:monospace;font-size:10px;color:#6B6E76">{{ s.hex }}</div>
        </div>
      </div>
    </div>
  </div>`

/** Every hue family and step, with hex values. */
export const AllHues = {
  name: 'All hues',
  render: () => ({ setup: () => ({ ramps }), template: RAMP }),
}

/** A single ramp at a larger size: Navy, the app chrome ramp (Navy 900 is #00123D). */
export const BrandNavy = {
  name: 'App chrome (Navy)',
  render: () => ({
    setup: () => ({ fam: ramps.find((r) => r.family === 'Navy') }),
    template: `
      <div class="row" style="flex-wrap:wrap;gap:10px">
        <div v-for="s in fam.steps" :key="s.step" style="width:120px">
          <div :style="{ background: s.hex, height: '88px', borderRadius: '10px', border: '1px solid rgba(0,0,0,.12)' }"></div>
          <div class="q-mt-xs" style="font-weight:600">Navy {{ s.step }}</div>
          <div style="font-family:monospace;font-size:11px;color:#71717A">{{ s.hex }}</div>
        </div>
      </div>`,
  }),
}
