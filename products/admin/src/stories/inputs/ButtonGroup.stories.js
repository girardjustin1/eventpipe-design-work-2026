/** BASE COMPONENTS / Button Group → Quasar QBtnGroup. */
import { ref } from 'vue'

export default {
  id: 'eventpipe-admin-components-actions-button-group', title: 'Design System/Components/Actions/Button Group',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A button group is a few related buttons joined into one control. There are two examples on this page, a row of actions (Edit, Duplicate, Archive) and a view switch (List, Board, Calendar).

## Design
It's Quasar's **QBtnGroup**, and the only custom part is two overrides in \`app.scss\`. One takes the shadow off the group in every state. The other puts a 1 px divider between the buttons, in the button's own text color at 35 percent, so it still reads as a light line whether the group is filled or outlined.

## Implementation
\`Button Group → QBtnGroup\`. The view switch isn't a separate component, it's three buttons that each pick their own color: \`primary\` with white text for the selected one, \`grey-3\` with dark text for the rest.
` } } },
}

export const Actions = {
  render: () => ({ template: `
    <q-btn-group outline>
      <q-btn outline no-caps color="primary" icon="edit" label="Edit" />
      <q-btn outline no-caps color="primary" icon="content_copy" label="Duplicate" />
      <q-btn outline no-caps color="primary" icon="archive" label="Archive" />
    </q-btn-group>` }),
}

export const SegmentedToggle = {
  render: () => ({ setup: () => ({ view: ref('list') }), template: `
    <q-btn-group>
      <q-btn no-caps :color="view==='list'?'primary':'grey-3'" :text-color="view==='list'?'white':'dark'" icon="list" label="List" @click="view='list'" />
      <q-btn no-caps :color="view==='board'?'primary':'grey-3'" :text-color="view==='board'?'white':'dark'" icon="grid_view" label="Board" @click="view='board'" />
      <q-btn no-caps :color="view==='calendar'?'primary':'grey-3'" :text-color="view==='calendar'?'white':'dark'" icon="calendar_month" label="Calendar" @click="view='calendar'" />
    </q-btn-group>` }),
}
