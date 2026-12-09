/** PATTERNS / Forms → QForm + inputs + validation (composition) */
import { ref } from 'vue'
export default {
  id: 'eventpipe-admin-components-forms-form-example', title: 'Design System/Components/Forms/Form Example',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
This page puts the form pieces together: layout, labels, validation and a submit. The example is the guest details on a reservation, as staff edit them: a lead guest name, an email, a phone number and a note for the hotel.

## Design
It's a **QForm** with four outlined **QInput** fields in one column, 400 px wide at most. The three required fields have a \`*\` in the label and one rule each. The note for the hotel has no rule, so it can't hold up the submit.

An error shows under the field it belongs to. There's one primary button, "Save changes", with a flat "Reset" beside it. QForm runs every rule on submit and only emits \`submit\` once they all pass.

## Rules
- Keep a form to one column and mark the required fields.
- Show an error inline, under its field. An invalid email or phone blocks the submit.
- Give the form one primary submit.
- The note for the hotel is optional and never blocks the save.

## Implementation
\`Form → QForm\`, with \`QInput\` and its \`rules\` prop doing the validation. The phone field uses \`mask="(###) ###-####"\`. The fields here use QInput's own \`label\`, not the label-above **Form Field** wrapper.
` } } },
}
export const GuestDetails = {
  name: 'Guest Details',
  render: () => ({
    setup() {
      const name = ref(''); const email = ref(''); const phone = ref(''); const requests = ref(''); const done = ref(false)
      return { name, email, phone, requests, done, submit: () => (done.value = true) }
    },
    template: `
      <q-form @submit="submit" class="q-gutter-md" style="max-width:400px">
        <div>
          <div class="text-h6">Guest details</div>
          <div class="text-grey-7">Reservation R-05150380 · Hilton Garden Inn Columbia</div>
        </div>
        <q-input v-model="name" outlined label="Lead guest name *" :rules="[v => !!v || 'Required']" />
        <q-input v-model="email" outlined label="Email *" type="email" hint="Reservation emails go to this address" :rules="[v => /.+@.+\\..+/.test(v) || 'Enter a valid email']" />
        <q-input v-model="phone" outlined label="Phone *" mask="(###) ###-####" :rules="[v => (v && v.length>=10) || 'Enter a valid phone']" />
        <q-input v-model="requests" outlined type="textarea" label="Note for the hotel (optional)" hint="For example, connecting rooms with R-05150889" />
        <div><q-btn type="submit" color="primary" label="Save changes" /><q-btn type="reset" flat color="primary" label="Reset" class="q-ml-sm" /></div>
        <q-banner v-if="done" class="bg-positive text-white rounded-borders">Reservation R-05150380 updated.</q-banner>
      </q-form>` }),
}
