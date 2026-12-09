/** BASE COMPONENTS / Inputs / Input File → QFile (outlined) inside Form Field. */
import { ref } from 'vue'
import DsField from '../../components/DsField.vue'

export default {
  id: 'eventpipe-admin-components-forms-input-file', title: 'Design System/Components/Forms/Input File',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
Input File is the compact file picker. It's one outlined field, and it shows the name of whatever file was chosen.

## Design
There's no wrapper here. It's Quasar's **QFile**, outlined and dense, placed in the control slot of **Form Field**, with an \`attach_file\` icon in front and a clear button. With \`multiple\` and \`use-chips\`, each chosen file becomes a chip in the field.

## Rules
- For drag and drop with a list of the selected files, use **File Upload**.
- For a field with a Browse button attached, use **File Field**.

## Implementation
\`Input File → QFile\` (\`outlined dense clearable\`) inside \`DsField.vue\`.
` } } },
}

export const Default = {
  render: () => ({
    components: { DsField },
    setup: () => ({ file: ref(null) }),
    template: `
      <div style="max-width:340px">
        <ds-field label="Upload logo" hint="PNG or SVG · up to 5MB">
          <q-file v-model="file" outlined dense clearable placeholder="Choose a file">
            <template #prepend><q-icon name="attach_file" /></template>
          </q-file>
        </ds-field>
      </div>`,
  }),
}

export const Multiple = {
  render: () => ({
    components: { DsField },
    setup: () => ({ files: ref([]) }),
    template: `
      <div style="max-width:340px">
        <ds-field label="Attachments" required>
          <q-file v-model="files" outlined dense multiple use-chips clearable placeholder="Choose files">
            <template #prepend><q-icon name="attach_file" /></template>
          </q-file>
        </ds-field>
      </div>`,
  }),
}
