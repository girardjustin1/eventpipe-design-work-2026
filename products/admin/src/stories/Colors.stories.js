// FOUNDATIONS / Colors: Tier-2 semantic color tokens (--ds-color-*)
import { semanticGroups } from './_tokens-data.js'

export default {
  id: 'eventpipe-admin-foundations-colors', title: 'Design System/Foundations/Colors',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: { docs: { description: { component: `
## Overview
The **semantic color tokens** for the light theme: the roles the components use.
Most point at a primitive from **Foundations / Palette** (shown as the gray chip),
and the rest are fixed values. Each one carries usage guidance.

Use them through CSS custom properties (\`var(--ds-color-background-brand-bold)\`) or the
generated helpers (\`.bg-ds-brand-bold\`, \`.text-ds-subtle\`, \`.border-ds-bold\`).
Quasar components are bridged through brand vars (\`$primary\` is #2561FA, and so on).
The **brand blue is #2561FA**, with Azure as the brand ramp and Graphite for neutrals.
Status uses Red, Yellow, Green, Blue and Violet. Links are #2561FA.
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

/** Semantic roles grouped by purpose, with hex + the primitive each maps to. */
export const Roles = {
  render: () => ({ setup: () => ({ groups: semanticGroups }), template: TABLE }),
}
