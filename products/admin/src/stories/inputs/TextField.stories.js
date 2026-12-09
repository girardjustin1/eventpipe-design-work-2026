/** INPUTS / Text Field → Quasar: QInput (outlined). All field types & variations,
 *  outlined style. Ref: https://quasar.dev/vue-components/input#outlined */
import { ref } from 'vue'

export default {
  id: 'eventpipe-admin-components-forms-text-field', title: 'Design System/Components/Forms/Text Field',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
A text field takes one line of typed text. This page is the long one, because it's the reference for Quasar's **QInput** in admin and it walks through each \`type\`, label style, helper, affix, mask and state.

## Design
Fields are outlined, all of them. Every QInput and QSelect in the admin source uses that variant, and so does every example on this page. The outline shows where each field starts and ends on a white page, so a long form reads as a set of boxes to fill.

The label here sits in a different place from an admin form. Here it's Quasar's floating label, inside the field. The admin pattern puts it above the control, and the component for that is **DsInput**, which is a dense outlined QInput inside \`DsField\` (see **Input** and **Form Field**).

That difference decides the height too. A dense outlined field is held to 40 px in \`app.scss\`, the same as a standard button, and DsInput and DsSelect are dense. A field that isn't dense and has a floating label is left alone, because the label needs room to move to the top on focus and a fixed 40 px breaks that.

Two more overrides in \`app.scss\` apply to every field. Outlined corners are 4 px. And the icons in the prepend and append slots are 20 px where Quasar would make them 24, because at 24 a heavy glyph like the password eye reads larger than a calendar or a clock.

## Rules
- Use it when the value is short and typed freely, and set \`type\` for email, number, password, tel, url, search, date or time.
- If the text is long, that's the textarea type shown under **Types**, and if it's a choice from a set, that's a **Select**.
- Every field gets a \`label\`.
- Errors show through \`:rules\`, or through \`error\` with \`error-message\`.

## Implementation
\`Text Field → QInput\` (outlined), and the labeled wrapper is \`DsInput.vue\`. \`app.scss\` also strips the shadow from Quasar's standout variant so a field stays on the same elevation as the rest of the form. No field in the source uses standout, though.
` } } },
}

/** Basic outlined field. */
export const Basic = {
  render: () => ({ setup: () => ({ v: ref('') }), template: `<q-input v-model="v" outlined label="Guest name" style="max-width:320px" />` }),
}

/** Every input type, outlined. */
export const Types = {
  parameters: { docs: { description: { story: 'Every QInput `type`, outlined.' } } },
  render: () => ({
    setup: () => ({
      text: ref(''), pwd: ref(''), show: ref(false), email: ref(''), search: ref(''),
      tel: ref(''), num: ref(2), url: ref(''), date: ref('2026/06/02'), time: ref('15:00'),
      dt: ref('2026-06-02T15:00'), area: ref(''), grow: ref(''),
    }),
    template: `
      <div class="column q-gutter-md" style="max-width:340px">
        <q-input v-model="text" outlined label="Text (default)" />
        <q-input v-model="pwd" outlined :type="show ? 'text' : 'password'" label="Password">
          <template #append><q-icon :name="show ? 'visibility' : 'visibility_off'" class="cursor-pointer" @click="show=!show" /></template>
        </q-input>
        <q-input v-model="email" outlined type="email" label="Email" />
        <q-input v-model="search" outlined type="search" label="Search" debounce="300"><template #prepend><q-icon name="search" /></template></q-input>
        <q-input v-model="tel" outlined type="tel" label="Phone" />
        <q-input v-model="num" outlined type="number" label="Guests" />
        <q-input v-model="url" outlined type="url" label="Website" />
        <q-input v-model="date" outlined type="date" label="Date" stack-label />
        <q-input v-model="time" outlined type="time" label="Time" stack-label />
        <q-input v-model="dt" outlined type="datetime-local" label="Date & time" stack-label />
        <q-input v-model="area" outlined type="textarea" label="Notes (textarea)" />
        <q-input v-model="grow" outlined autogrow label="Auto-grow" hint="Grows as you type" />
      </div>`,
  }),
}

/** Labels: floating, stacked, and stacked with a placeholder. */
export const Labels = {
  render: () => ({ setup: () => ({ a: ref(''), b: ref(''), c: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="a" outlined label="Floating label" />
      <q-input v-model="b" outlined stack-label label="Stacked label" />
      <q-input v-model="c" outlined label="With placeholder" placeholder="e.g. Jane Doe" stack-label />
    </div>` }),
}

/** Helpers: a hint, a counter with `maxlength`, a clear button and a loading state. */
export const Helpers = {
  render: () => ({ setup: () => ({ a: ref(''), b: ref(''), c: ref('Clear me'), d: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="a" outlined label="With hint" hint="We never share it" />
      <q-input v-model="b" outlined label="Counter" counter maxlength="20" />
      <q-input v-model="c" outlined label="Clearable" clearable />
      <q-input v-model="d" outlined label="Loading" loading />
    </div>` }),
}

/** Affixes: a prefix, a suffix, an icon in the prepend slot, an icon in the append slot, and a button after the field. */
export const Affixes = {
  render: () => ({ setup: () => ({ a: ref(''), b: ref(''), c: ref(''), d: ref(''), e: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="a" outlined label="Amount" prefix="$" />
      <q-input v-model="b" outlined label="Weight" suffix="kg" />
      <q-input v-model="c" outlined label="Prepend icon"><template #prepend><q-icon name="person" /></template></q-input>
      <q-input v-model="d" outlined label="Append icon"><template #append><q-icon name="event" /></template></q-input>
      <q-input v-model="e" outlined label="Append button"><template #after><q-btn round dense flat icon="send" /></template></q-input>
    </div>` }),
}

/** Validation: a required rule, an email rule checked lazily, and a forced error state. */
export const Validation = {
  render: () => ({ setup: () => ({ email: ref(''), req: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="req" outlined label="Required *" :rules="[v => !!v || 'This field is required']" />
      <q-input v-model="email" outlined label="Email *" lazy-rules :rules="[v => /.+@.+\\..+/.test(v) || 'Enter a valid email']" />
      <q-input model-value="bad value" outlined label="Error state" error error-message="Something is wrong" />
    </div>` }),
}

/** Masks for a date and a phone number. */
export const Masks = {
  render: () => ({ setup: () => ({ date: ref(''), phone: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="date" outlined label="Date" mask="##/##/####" hint="MM/DD/YYYY" />
      <q-input v-model="phone" outlined label="Phone" mask="(###) ###-####" />
    </div>` }),
}

/** States: disabled, read-only, dense and rounded. */
export const States = {
  render: () => ({ setup: () => ({ a: ref('') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input model-value="Disabled" outlined label="Disabled" disable />
      <q-input model-value="Read only" outlined label="Read only" readonly />
      <q-input v-model="a" outlined dense label="Dense" />
      <q-input v-model="a" outlined rounded label="Rounded" />
    </div>` }),
}

/** Pickers: a date and a time chosen from a popup inside an outlined field. */
export const Pickers = {
  render: () => ({ setup: () => ({ date: ref('2026/06/02'), time: ref('15:00') }), template: `
    <div class="column q-gutter-md" style="max-width:340px">
      <q-input v-model="date" outlined label="Check-in date">
        <template #append>
          <q-icon name="event" class="cursor-pointer">
            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
              <q-date v-model="date" color="primary"><div class="row items-center justify-end"><q-btn v-close-popup label="Close" color="primary" flat /></div></q-date>
            </q-popup-proxy>
          </q-icon>
        </template>
      </q-input>
      <q-input v-model="time" outlined label="Arrival time">
        <template #append>
          <q-icon name="schedule" class="cursor-pointer">
            <q-popup-proxy cover transition-show="scale" transition-hide="scale">
              <q-time v-model="time" color="primary"><div class="row items-center justify-end"><q-btn v-close-popup label="Close" color="primary" flat /></div></q-time>
            </q-popup-proxy>
          </q-icon>
        </template>
      </q-input>
    </div>` }),
}
