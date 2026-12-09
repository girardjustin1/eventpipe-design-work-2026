/** COMPONENTS / Actions / Popover → QMenu hosting interactive content. */
import { ref } from 'vue'

export default {
  id: 'eventpipe-admin-components-actions-popover', title: 'Design System/Components/Actions/Popover',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A popover is a small panel that opens from a trigger and stays anchored to it. There are two examples on this page, a filter form behind a Filters button and a short note behind an info icon.

## Design
It isn't a component, it's a Quasar **QMenu** written inside its trigger with the content in a padded block. What sets it apart from a tooltip is that staff can use what's in it. The filter example has a select, a text field and two buttons in it, and pressing either button closes it.

## Rules
- A plain list of actions isn't a popover, it's a **Dropdown**, and a hint that only shows on hover is a **Tooltip**.

## Implementation
\`Popover → QMenu\`. Both examples set \`anchor\`, \`self\` and a 6 px \`offset\` on it. The Reset and Apply buttons close it because they carry \`v-close-popup\`.
` } } },
}

export const FilterPopover = {
  render: () => ({
    setup: () => ({ team: ref('Any'), org: ref(''), teams: ['Any', 'Engineering', 'Product', 'Design'] }),
    template: `
      <q-btn outline no-caps color="primary" icon="filter_list" label="Filters">
        <q-menu anchor="bottom left" self="top left" :offset="[0,6]">
          <div style="padding:16px; width:260px;" class="column q-gutter-sm">
            <div style="font-weight:700;">Filter requests</div>
            <q-select v-model="team" :options="teams" outlined dense label="Team" hide-bottom-space />
            <q-input v-model="org" outlined dense label="Organization" hide-bottom-space />
            <div class="row justify-end q-gutter-sm q-mt-sm">
              <q-btn flat no-caps color="primary" label="Reset" v-close-popup />
              <q-btn unelevated no-caps color="primary" label="Apply" v-close-popup />
            </div>
          </div>
        </q-menu>
      </q-btn>`,
  }),
}

export const InfoPopover = {
  render: () => ({
    template: `
      <span class="row inline items-center q-gutter-xs">
        Pipe ID
        <q-icon name="info" size="16px" color="grey-6" class="cursor-pointer">
          <q-menu anchor="bottom middle" self="top middle" :offset="[0,6]">
            <div style="padding:12px 14px; max-width:240px;" class="text-body2">The unique pipeline identifier for this inventory request.</div>
          </q-menu>
        </q-icon>
      </span>`,
  }),
}
