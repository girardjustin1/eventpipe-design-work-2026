/** APPLICATION COMPONENTS / File Upload → DsFileUpload.vue (dropzone). */
import { ref } from 'vue'
import DsFileUpload from '../../components/DsFileUpload.vue'

export default {
  id: 'eventpipe-admin-components-forms-file-upload', title: 'Design System/Components/Forms/File Upload',
  component: DsFileUpload,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
This is a dropzone. Staff drag files onto it, or click it and browse, and whatever they pick shows up in a list underneath.

## Design
The zone itself is a dashed box: an upload icon, the line "Click to upload or drag and drop", and a hint below that. Drag a file over it and the border and background change color. Click anywhere in it and the file dialog opens, by way of a hidden input.

Every file that's picked gets a row with its name, its size and a remove button. If \`multiple\` is on, new files join the list. If it's off, a new file takes the place of the one that was there.

The hint is only text, and unless it's changed it reads "PNG, JPG or PDF · up to 10MB". \`accept\` is handed to the file dialog, but a dropped file isn't checked for type or size.

## Rules
- If it's one file picked from a single field, that's **File Field** or **Input File**.

## Implementation
The component is \`DsFileUpload.vue\`, and \`v-model\` is the \`File[]\`. Its props are \`accept\`, \`multiple\` (on by default), \`hint\` and \`disabled\`, and the remove button carries \`aria-label="Remove"\`. In the admin Storybook it's mounted on this page and nowhere else.
` } } },
}

export const Default = { render: () => ({ components: { DsFileUpload }, setup: () => ({ files: ref([]) }), template: `<div style="max-width:460px"><ds-file-upload v-model="files" /></div>` }) }

export const SingleImage = {
  render: () => ({ components: { DsFileUpload }, setup: () => ({ files: ref([]) }), template: `
    <div style="max-width:460px"><ds-file-upload v-model="files" :multiple="false" accept="image/*" hint="PNG or JPG · up to 5MB" /></div>` }),
}
