/** NAVIGATION / Tabs: Quasar QTabs + QTab + QTabPanels, styled as chips (.ds-tabs--chip) */
import { ref } from 'vue'
export default {
  title: 'Design System/Components/Layout & Structure/Tabs',
  id: 'presto-booking-components-layout-structure-tabs',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Tabs let a guest flip between views of the same thing without leaving the page. The example is a hotel with four: Overview, Rooms, Amenities and Reviews.

## Design
Each tab is a rounded chip. The selected chip takes the light selected fill, a brand-colored border, bold text and a brand-colored icon. The others sit on the plain surface with a gray border and gray text. Tabs and toggles use this one chip in both products and in Banner Lab, so a view switch looks the same wherever it appears. A filled chip shows the selected view at a glance, where an underline is a thin mark that a busy screen can bury.

The row is Quasar's three parts: **QTabs** is the row, **QTab** is each chip, and **QTabPanels** holds the content. The \`.ds-tabs--chip\` class in \`app.scss\` turns the row into chips and hides Quasar's underline indicator. The panels are \`animated\`, so the content slides when the tab changes.

The selected chip uses this product's own tokens, \`background.selected\` and \`border.brand\`, so it is navy here and azure in the admin product. On Hotel Details the tabs are a component of their own, **Detail Tabs**, which keeps its own style. QTabs appears only in this example.

## Rules
- Use tabs when one object has two to six views that are peers, a hotel's Overview, Rooms, Amenities and Reviews for instance.
- If it's the top-level sections of the site, or steps that happen in order, tabs are the wrong thing.
- Keep the labels short, one or two words, so the chips stay on one line.

## Implementation
\`Tabs → QTabs + QTab + QTabPanels\` with the \`.ds-tabs--chip\` class, plus \`no-caps\`, \`inline-label\` and \`indicator-color="transparent"\`.

\`\`\`html
<q-tabs v-model="tab" class="ds-tabs--chip" no-caps inline-label indicator-color="transparent" align="left">
  <q-tab name="overview" icon="hotel" label="Overview" />
  <q-tab name="rooms" icon="king_bed" label="Rooms" />
</q-tabs>
\`\`\`

QTabs gives the row the \`tablist\` role and each chip the \`tab\` role with \`aria-selected\`. The arrow keys move between chips, Home and End jump to the ends, and keyboard focus draws a 2 px brand outline around the chip.
` } } },
}
export const Basic = {
  render: () => ({ setup: () => ({ tab: ref('overview') }), template: `
    <div style="max-width:560px">
      <q-tabs v-model="tab" class="ds-tabs--chip" no-caps inline-label indicator-color="transparent" align="left">
        <q-tab name="overview" icon="hotel" label="Overview" />
        <q-tab name="rooms" icon="king_bed" label="Rooms" />
        <q-tab name="amenities" icon="pool" label="Amenities" />
        <q-tab name="reviews" icon="reviews" label="Reviews" />
      </q-tabs>
      <q-tab-panels v-model="tab" animated style="margin-top:8px">
        <q-tab-panel name="overview">A boutique stay in the heart of the city…</q-tab-panel>
        <q-tab-panel name="rooms">Choose from 4 room types…</q-tab-panel>
        <q-tab-panel name="amenities">Pool · Spa · Free WiFi · Breakfast…</q-tab-panel>
        <q-tab-panel name="reviews">4.5 ★ · 1,284 guest reviews…</q-tab-panel>
      </q-tab-panels>
    </div>` }),
}
