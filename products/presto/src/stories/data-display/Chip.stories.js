import { QChip } from 'quasar'
import { ref } from 'vue'

/**
 * DATA DISPLAY / Chip  →  Quasar: QChip  (direct usage)
 */
const meta = {
  title: 'Design System/Components/Typography & Content/Chip',
  id: 'presto-booking-components-typography-content-chip',
  component: QChip,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A chip is a small pill for one short thing: a tag, a status, a person, a filter that's switched on. On the **Table** page a dense chip carries each reservation's status.

## Design
There's no wrapper. It's Quasar's **QChip**, with one override in \`app.scss\`.

Quasar sizes a chip's icons from its text (1.5em, or 1.25em when dense), and the override fixes them at 20 px. It also makes the chip 4 px taller, adds 2 px between the label and its icons, and sets the label to \`--ds-font-weight-medium\`. In Presto that token is 400, because PT Sans ships only 400 and 700.

A group of chips you choose from is a separate component, **Choice Chips**.

## Rules
- Use chips for values there can be several of and that can be taken away: tags, recipients, filters.
- Keep the label to one or two words, and truncate a long value.
- Make a chip \`removable\` only when removing it means something and can be undone.
- For one choice from a small set, use **Radio Group** or a toggle button.
- Status chips take the semantic colors: \`positive\`, \`warning\`, \`negative\`.
- A chip isn't primary navigation, and it doesn't hold a sentence.

## Props
| Prop | Notes |
| --- | --- |
| \`color\` / \`text-color\` | Brand tokens |
| \`icon\` / \`icon-right\` | Leading / trailing icon |
| \`removable\` | Shows an × and emits \`@remove\` |
| \`outline\` | Low-emphasis style |
| \`clickable\` | Adds hover/ripple + \`@click\` |
| \`selected\` | Two-way \`v-model:selected\` for filter chips |
| \`size\` / \`dense\` | Sizing |

Place a \`QAvatar\` in the default slot for an avatar chip.

## Implementation
\`Chip → QChip\`, used directly. The override is in \`src/css/app.scss\`.
`,
      },
    },
  },
}
export default meta

/** Basic example. */
export const Basic = {
  render: () => ({
    template: `<q-chip color="primary" text-color="white">Label</q-chip>`,
  }),
}

/** Common states / configurations. */
export const States = {
  render: () => ({
    setup: () => ({ show: ref(true), selected: ref(true) }),
    template: `
      <div class="q-gutter-sm row items-center">
        <q-chip color="primary" text-color="white">Default</q-chip>
        <q-chip outline color="primary">Outline</q-chip>
        <q-chip clickable color="secondary" text-color="white">Clickable</q-chip>
        <q-chip v-if="show" removable color="accent" text-color="white" @remove="show=false">Removable</q-chip>
        <q-chip v-model:selected="selected" color="primary" text-color="white">Selectable</q-chip>
      </div>`,
  }),
}

/** Variants: with icon, with avatar, status chips. */
export const Variants = {
  render: () => ({
    template: `
      <div class="q-gutter-sm row items-center">
        <q-chip icon="event" color="primary" text-color="white">With icon</q-chip>
        <q-chip>
          <q-avatar color="primary" text-color="white">A</q-avatar>
          Avatar chip
        </q-chip>
        <q-chip dense color="positive" text-color="white">Active</q-chip>
        <q-chip dense color="warning" text-color="white">Away</q-chip>
        <q-chip dense color="negative" text-color="white">Busy</q-chip>
      </div>`,
  }),
}
