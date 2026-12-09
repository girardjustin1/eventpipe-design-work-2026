import { QBtn } from 'quasar'

/**
 * INPUTS / Button  →  Quasar: QBtn  (direct usage, no wrapper)
 */
const meta = {
  title: 'Design System/Components/Actions/Button',
  id: 'presto-booking-components-actions-button',
  component: QBtn,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
## Overview
A guest presses a button when they're ready to commit to something: Search, Choose your room, Cancel reservation. So each view gets one filled primary button, and whatever else is on that view sits a step below it.

## Design
There's no custom button under this one. It's Quasar's **QBtn**, because it already has every variant the booking site needs.

The look comes from one override in \`app.scss\`. Corners are 4 px, the same as the existing booking site, so new screens can sit beside old ones. Labels are no longer forced into capitals, and there's no shadow in any state. The weight is 700, because PT Sans ships only 400 and 700.

Next to Quasar's colors there are two filled treatments (see **Variants**). Secondary, \`.ds-btn--secondary\`, is a gray fill with dark text, for the lower-emphasis choice. Danger, \`.ds-btn--danger\`, is a red fill, for destructive actions. Neither changes anything but color, so the button stays its normal size.

## Rules
- One primary button per view.
- The choice paired with a primary, such as Cancel beside Save, is the filled gray Secondary.
- Lesser actions elsewhere on the view are flat or outline, so the main action is the one that stands out.
- A destructive action gets \`color="negative"\`, a label that says what it does, and a confirm step. Color alone doesn't signal danger.
- For an async action, show \`loading\`. Don't disable the button silently.
- Start the label with a verb: "Choose your room", "Cancel reservation".

## Props
| Prop | Notes |
| --- | --- |
| \`color\` | Brand token: \`primary\`, \`secondary\`, \`accent\`, \`positive\`, \`negative\`, \`info\`, \`warning\`, \`dark\` |
| \`label\` | Text label (or use the default slot for custom content) |
| \`icon\` / \`icon-right\` | Material icon name |
| \`outline\` / \`flat\` / \`unelevated\` / \`push\` | Visual emphasis levels |
| \`round\` / \`rounded\` | Shape; \`round\` for icon-only |
| \`size\` | \`xs\` … \`xl\` |
| \`loading\` | Shows a spinner and blocks clicks |
| \`disable\` | Non-interactive state |
| \`to\` / \`href\` | Render as a router-link / anchor |

## Implementation
\`Button → QBtn\`, used directly. The brand fill in the examples is \`color="primary"\`; a matching \`.ds-btn--primary\` class is also in \`app.scss\`. Grouped buttons use \`QBtnGroup\`. A FAB is \`QBtn\` with \`fab\` or \`round\`. A toggle is \`QBtnToggle\`.
`,
      },
    },
  },
  argTypes: {
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'accent', 'positive', 'negative', 'info', 'warning', 'dark'],
    },
    label: { control: 'text' },
    icon: { control: 'text' },
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    outline: { control: 'boolean' },
    flat: { control: 'boolean' },
    rounded: { control: 'boolean' },
    loading: { control: 'boolean' },
    disable: { control: 'boolean' },
  },
  args: { color: 'primary', label: 'Button', size: 'md' },
}
export default meta

/** The default high-emphasis button. Edit it live in Controls. */
export const Basic = {
  render: (args) => ({
    setup: () => ({ args }),
    template: `<q-btn v-bind="args" />`,
  }),
}

/** Common states: default, loading, disabled. */
export const States = {
  parameters: { docs: { description: { story: 'Default, loading and disabled. Loading shows a spinner and blocks clicks.' } } },
  render: () => ({
    template: `
      <div class="q-gutter-sm">
        <q-btn color="primary" label="Default" />
        <q-btn color="primary" label="Loading" loading />
        <q-btn color="primary" label="Disabled" disable />
      </div>`,
  }),
}

/** Variants: the DS color treatments (primary / secondary / danger) plus the
 *  Quasar emphasis levels. The color classes (`ds-btn--secondary`,
 *  `ds-btn--danger`) set color only, so they render at normal button size. */
export const Variants = {
  parameters: { docs: { description: { story: 'The three color treatments (primary, secondary, danger), then the emphasis levels: outline, flat and rounded.' } } },
  render: () => ({
    template: `
      <div class="q-gutter-sm">
        <q-btn unelevated no-caps color="primary" label="Primary" />
        <q-btn unelevated no-caps class="ds-btn--secondary" label="Secondary" />
        <q-btn unelevated no-caps class="ds-btn--danger" label="Danger" />
        <q-btn outline no-caps color="primary" label="Outline" />
        <q-btn flat no-caps color="primary" label="Flat" />
        <q-btn rounded no-caps color="primary" icon="add" label="Rounded" />
        <q-btn round color="primary" icon="favorite" />
      </div>`,
  }),
}
