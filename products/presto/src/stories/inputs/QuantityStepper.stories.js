// INPUTS / Quantity Stepper — compact − / value / + numeric control with an
// optional "remove" affordance: when `removable`, hitting the floor swaps the
// − for a trash can that clears the value and emits `remove`.
import { ref } from 'vue'
import QuantityStepper from '../../components/QuantityStepper.vue'

export default {
  title: 'Design System/Components/Forms/Quantity Stepper',
  id: 'presto-booking-components-forms-quantity-stepper',
  component: QuantityStepper,
  tags: ['autodocs'],
  argTypes: {
    modelValue: { control: 'number' },
    min: { control: 'number' },
    max: { control: 'number' },
    removable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    size: { control: 'inline-radio', options: ['sm', 'md'] },
  },
  parameters: { docs: { description: { component: `
## Overview
A guest uses the quantity stepper to say how many rooms they want for a night. It's small: a minus button, the number, a plus button, and a border around the three.

## Design
Neither button will step the value past \`min\` or \`max\`, it goes disabled instead. In the booking dialog, on the group room card and in the cart, \`max\` is however many rooms are left for that night.

There's one extra behavior, and it's opt-in. With \`removable\` set, the minus becomes a trash can once the value is down to \`min\`, and pressing it sends the value to 0 and emits \`remove\` so the parent can drop the line. That's how the cart takes a night off a room.

It has two sizes. The \`md\` one has 36 px buttons, and \`sm\` has 30 px buttons.

## Implementation
\`QuantityStepper.vue\`. Props: \`modelValue\` (default 1), \`min\` (0), \`max\` (99), \`step\` (1), \`removable\`, \`disabled\` and \`size\` (\`sm\` or \`md\`, default \`md\`). The buttons have an \`aria-label\` each (Decrease or Remove, and Increase), and the number is an \`aria-live="polite"\` region.

\`\`\`html
<quantity-stepper v-model="qty" :min="1" :max="roomsLeft" removable @remove="dropItem" />
\`\`\`
` } } },
}

/** Standard stepper. The minus disables at min and the plus at max. */
export const Default = {
  render: () => ({
    components: { QuantityStepper },
    setup: () => ({ qty: ref(2) }),
    template: `<quantity-stepper v-model="qty" :min="0" :max="10" />`,
  }),
}

/** Removable. Take the value down to 1 and the minus becomes a trash can. Press it to remove the line. */
export const Removable = {
  render: () => ({
    components: { QuantityStepper },
    setup() {
      const qty = ref(3)
      const removed = ref(false)
      const addBack = () => { removed.value = false; qty.value = 1 }
      return { qty, removed, addBack }
    },
    template: `
      <div style="display:flex;align-items:center;gap:16px;min-height:40px">
        <template v-if="!removed">
          <quantity-stepper v-model="qty" :min="1" :max="6" removable @remove="removed = true" />
          <span style="color:var(--ds-color-text-subtle);font-size:0.875rem">Decrease to 1 → the − becomes a trash can; tap it to remove.</span>
        </template>
        <template v-else>
          <span style="color:var(--ds-color-text-danger);font-weight:600">Removed from cart</span>
          <button @click="addBack" style="border:1px solid var(--ds-color-border-bold);background:none;border-radius:var(--ds-radius-md);padding:6px 14px;font-weight:600;cursor:pointer">Add back</button>
        </template>
      </div>`,
  }),
}

/** Both sizes. */
export const Sizes = {
  render: () => ({
    components: { QuantityStepper },
    setup: () => ({ a: ref(2), b: ref(2) }),
    template: `
      <div style="display:flex;align-items:center;gap:24px">
        <div style="display:flex;flex-direction:column;gap:6px;align-items:center"><quantity-stepper v-model="a" size="sm" :min="0" :max="9" /><small style="color:var(--ds-color-text-subtle)">sm</small></div>
        <div style="display:flex;flex-direction:column;gap:6px;align-items:center"><quantity-stepper v-model="b" size="md" :min="0" :max="9" /><small style="color:var(--ds-color-text-subtle)">md</small></div>
      </div>`,
  }),
}
