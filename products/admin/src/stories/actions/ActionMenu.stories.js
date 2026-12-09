/** ACTIONS / Action Menu → DsActionMenu (QBtn + QMenu) */
import DsActionMenu from '../../components/DsActionMenu.vue'

export default {
  id: 'eventpipe-admin-components-actions-action-menu', title: 'Design System/Components/Actions/Action Menu',
  component: DsActionMenu,
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
This is the ⋮ button and the menu of actions behind it. Staff find it at the end of a table row, and next to the buttons in a page header.

## Design
It comes in one size, 40×40, and there's no size prop. That's the standard control height here, so it lines up with the buttons beside it. The component comment gives the history: before this existed, the Payments screens had three sizes of the button, built three different ways.

The size is set in the component's own CSS, so a dense table or one of Quasar's size modifiers doesn't change it.

An item can do more than report a click. Give it \`copy\` and it copies that text and shows a "Copied" toast. Give it \`confirm\` and it asks in a dialog first, and the item only counts as picked when the answer is OK. With \`danger\` the label turns red, and so does the OK button in its confirm dialog.

## Rules
- Give every menu a \`label\` that names what it acts on, such as "Actions for TXN-2026-16006". The button is icon-only, so the label becomes its \`aria-label\`.
- Put a destructive item last, with \`danger\`, \`confirm\` and usually \`dividerBefore\`.
- Leave a disabled item in the list, so people learn the action exists.

## Implementation
\`DsActionMenu.vue\` is a QBtn with a QMenu inside it. Props: \`items\` and \`label\` (both required), \`icon\` (default \`more_vert\`) and \`disabled\`.

Each entry in \`items\` is an object:

\`{ label, icon?, danger?, disabled?, dividerBefore?, copy?, confirm? }\`

- \`copy: 'TXN-2026-16006'\` is the text to copy.
- \`confirm: { title, message, okLabel }\` is the wording of the confirm dialog.

Picking an item emits \`select(item)\`. It also dispatches a bubbling \`ds-action-select\` DOM event, so a page can handle every menu on it with one listener. The Payments screens do it that way.

The button has \`aria-haspopup="menu"\` and \`aria-expanded\`. The list is a \`role="menu"\` of \`role="menuitem"\` rows. Enter or Space picks an item, and Escape closes the menu and returns focus to the button.
` } } },
}

const ROW_ITEMS = [
  { label: 'View details', icon: 'visibility' },
  { label: 'Copy transaction ID', icon: 'content_copy', copy: 'TXN-2026-16006' },
  { label: 'Download receipt', icon: 'receipt_long' },
  { label: 'Refund payment', icon: 'undo', danger: true, dividerBefore: true,
    confirm: { title: 'Refund $1,359.00?', message: 'Elena Fischer will be refunded to their Visa ending 8821. This can’t be undone.', okLabel: 'Refund' } },
]

/** A row's actions. Destructive items sit last, below a divider, in red, and confirm first. */
export const Default = {
  args: { label: 'Actions for TXN-2026-16006', items: ROW_ITEMS },
  render: (args) => ({ components: { DsActionMenu }, setup: () => ({ args }), template: '<ds-action-menu v-bind="args" />' }),
}

/** Next to 40 px header buttons it is the same height, which is the reason it is 40×40. */
export const InPageHeader = {
  name: 'In a page header',
  render: () => ({
    components: { DsActionMenu },
    setup: () => ({ items: [
      { label: 'Duplicate invoice', icon: 'content_copy' },
      { label: 'Copy invoice number', icon: 'tag', copy: 'INV-2026-0406' },
      { label: 'Void invoice', icon: 'block', danger: true, dividerBefore: true,
        confirm: { title: 'Void INV-2026-0406?', message: 'The customer can no longer pay it. This can’t be undone.', okLabel: 'Void invoice' } },
    ] }),
    template: `
      <div style="display:flex; align-items:center; gap:10px;">
        <q-btn outline no-caps color="primary" icon="file_download" label="Download PDF" style="padding:0 16px;" />
        <q-btn outline no-caps color="primary" icon="notifications" label="Send Reminder" style="padding:0 16px;" />
        <ds-action-menu label="More invoice actions" :items="items" />
      </div>`,
  }),
}

/** In a table the button keeps its size. The rows fit it, not the other way around. */
export const InATable = {
  name: 'In a table',
  render: () => ({
    components: { DsActionMenu },
    setup: () => ({
      rows: [
        { id: 'TXN-2026-16006', name: 'Elena Fischer', amount: '$1,359.00' },
        { id: 'TXN-2026-15993', name: 'Noah Klein', amount: '$730.00' },
        { id: 'TXN-2026-15980', name: 'Jordan Alvarez', amount: '$804.00' },
      ],
      columns: [
        { name: 'id', label: 'Transaction', field: 'id', align: 'left' },
        { name: 'name', label: 'Customer', field: 'name', align: 'left' },
        { name: 'amount', label: 'Amount', field: 'amount', align: 'right' },
        { name: 'actions', label: '', field: () => '', align: 'right', style: 'width:64px' },
      ],
      itemsFor: (id) => [
        { label: 'View details', icon: 'visibility' },
        { label: 'Copy transaction ID', icon: 'content_copy', copy: id },
        { label: 'Refund payment', icon: 'undo', danger: true, dividerBefore: true, confirm: { title: `Refund ${id}?`, okLabel: 'Refund' } },
      ],
    }),
    template: `
      <q-table class="ds-table" :rows="rows" :columns="columns" row-key="id" flat bordered hide-bottom style="max-width:720px;">
        <template #body-cell-actions="props">
          <q-td :props="props"><ds-action-menu :label="'Actions for ' + props.row.id" :items="itemsFor(props.row.id)" /></q-td>
        </template>
      </q-table>`,
  }),
}

/** Disabled items stay visible (so people learn the action exists) but can't be picked. */
export const WithDisabledItem = {
  name: 'With a disabled item',
  args: { label: 'Actions for DSP-52721', items: [
    { label: 'View dispute', icon: 'visibility' },
    { label: 'Submit evidence', icon: 'upload_file', disabled: true },
    { label: 'Accept dispute', icon: 'gavel', danger: true, dividerBefore: true, confirm: { title: 'Accept this dispute?', okLabel: 'Accept' } },
  ] },
  render: Default.render,
}
