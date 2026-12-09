// FOUNDATIONS / Colors — Tier-2 semantic color tokens (--ds-color-*)
import { semanticGroups } from './_tokens-data.js'

export default {
  title: 'Design System/Foundations/Colors',
  id: 'presto-booking-foundations-colors',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
These are the color roles components use: 43 semantic tokens in eight groups, for the light theme. Each one points at a step in **Foundations / Palette**, shown as the gray chip beside it, and has a note on where it goes.

## Design
The brand is Navy and neutrals are Slate. Links are Navy. Status uses red, yellow, green and, for info, blue.

Quasar's own components get the same colors through its brand variables. \`$primary\` is Navy 900, #01113E.

## Implementation
Use a token as a CSS custom property, \`var(--ds-color-background-brand-bold)\`, or through a helper class: \`.bg-ds-brand-bold\`, \`.text-ds-subtle\`, \`.border-ds-bold\`.
` } } },
}

const TABLE = `
  <div class="column" style="gap:28px">
    <div v-for="(tokens, group) in groups" :key="group">
      <div class="text-subtitle1 q-mb-sm">{{ group }}</div>
      <div class="column" style="gap:8px">
        <div v-for="t in tokens" :key="t.name" class="row items-center no-wrap" style="gap:14px">
          <div :style="{ background: t.hex, width: '40px', height: '40px', borderRadius: '8px', border: '1px solid rgba(0,0,0,.15)', flex: '0 0 auto' }"></div>
          <div style="min-width:280px">
            <div style="font-family:monospace;font-size:12px">{{ t.name }}</div>
            <div class="text-caption" style="color:#6B6E76;max-width:380px">{{ t.desc }}</div>
          </div>
          <div style="font-family:monospace;font-size:12px;min-width:90px">{{ t.hex }}</div>
          <q-badge v-if="t.primitive" outline color="grey-7" :label="t.primitive" />
        </div>
      </div>
    </div>
  </div>`

/** Semantic roles grouped by purpose, each with its hex value and the palette step it points at. */
export const Roles = {
  render: () => ({ setup: () => ({ groups: semanticGroups }), template: TABLE }),
}
