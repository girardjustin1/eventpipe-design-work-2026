/** BASE COMPONENTS / Inputs / File Field → DsFileField.vue
 *  A single-line file picker with an attached "Browse" suffix button. Built on the
 *  native QFile — clicking the field or the Browse button opens the OS file dialog.
 *  For a full drag-and-drop dropzone, see Application Components / File Upload. */
import { ref } from 'vue'
import DsFileField from '../../components/DsFileField.vue'

export default {
  id: 'eventpipe-admin-components-forms-file-field', title: 'Design System/Components/Forms/File Field',
  component: DsFileField,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The file field is the one-line "Choose Image" picker with a **Browse** button attached. It's for a logo, a background or another single asset that staff upload from inside a form.

## Design
It's Quasar's **QFile** wrapped in \`DsField\`, so it has the same label, tooltip, sub-label, hint and error as the other fields. Clicking the field or the Browse button opens the operating system's file dialog, and the chosen \`File\` comes back through \`v-model\`.

Browse is pinned to the right edge as a full-height segment, with a hairline between it and the field. The field keeps the dense height of the other DS fields, with no height or font override, so it lines up with an input beside it.

\`display-value\` shows the name of a file that's already uploaded, before staff pick a new one. The **With existing file** example shows "EP Logo.png" that way.

## Rules
- Use it for a single asset inside a form, like a logo or a background.
- For dragging in many files, use **File Upload**, which is \`DsFileUpload\`.

## Implementation
The component is \`DsFileField.vue\`. On top of the \`DsField\` props it takes \`placeholder\` (default "Choose Image"), \`button-label\` (default "Browse"), \`display-value\`, \`accept\` (default \`image/*\`), \`multiple\` and \`clearable\`. In this Storybook it's mounted in the Customized Page Revamp design request.
` } } },
}

export const Default = {
  render: () => ({
    components: { DsFileField },
    setup: () => ({ file: ref(null) }),
    template: `<div style="max-width:560px"><ds-file-field v-model="file" label="Landing Page Logo" tooltip="Displayed on the landing page." /></div>`,
  }),
}

export const WithExistingFile = {
  name: 'With existing file',
  render: () => ({
    components: { DsFileField },
    setup: () => ({ file: ref(null) }),
    template: `<div style="max-width:560px"><ds-file-field v-model="file" label="Event Logo" display-value="EP Logo.png" /></div>`,
  }),
}

export const Required = {
  render: () => ({
    components: { DsFileField },
    setup: () => ({ file: ref(null) }),
    template: `<div style="max-width:560px"><ds-file-field v-model="file" label="Hotel List Background" required hint="PNG or JPG · recommended 345px × 215px" /></div>`,
  }),
}

export const Disabled = {
  render: () => ({
    components: { DsFileField },
    setup: () => ({ file: ref(null) }),
    template: `<div style="max-width:560px"><ds-file-field v-model="file" label="Advertisement" disabled /></div>`,
  }),
}
