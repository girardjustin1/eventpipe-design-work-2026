/**
 * FOUNDATIONS / Icons: Quasar QIcon with Material Icons (@quasar/extras)
 * Grouped from the icons the admin screens and components in this Storybook use.
 */
export default {
  id: 'eventpipe-admin-foundations-icons', title: 'Design System/Foundations/Icons',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: { docs: { description: { component: `
## Overview
Icons are drawn with **QIcon** from **Material Icons**, the only icon font the Storybook loads. The page lists them in eight groups, and every icon in them comes from an admin screen or component in this Storybook: navigation, row actions, data and filters, status, events and hotels, payments, email, and the text editor.

## Rules
- Use this one set, and give an icon that acts on its own a label.
- Match the icon size to the text beside it: 20 to 24px next to body copy.
- Back the meaning up with a color token: \`positive\` for paid or confirmed, \`negative\` for failed or canceled.
- Pick the icon a screen already uses for the same action before adding a new one: \`more_horiz\` opens a row's actions, \`filter_alt\` opens filters, \`file_download\` exports.

## Implementation
\`\`\`html
<q-icon name="event" size="24px" color="primary" />
\`\`\`
The font is self-hosted through \`@quasar/extras\` and imported in \`.storybook/preview.js\`. \`size\` takes \`xs sm md lg xl\` or any CSS length, and \`color\` takes any brand color name.
` } } },
}

// Shared grid template (icons are passed in via setup() as `items`).
const GRID = `
  <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:14px">
    <div v-for="n in items" :key="n" class="column items-center q-gutter-xs"
         style="padding:10px;border:1px solid #eee;border-radius:10px">
      <q-icon :name="n" size="26px" color="primary" />
      <div class="text-caption text-center" style="word-break:break-word">{{ n }}</div>
    </div>
  </div>`

const cat = (name, items) => ({
  name,
  render: () => ({ setup: () => ({ items }), template: GRID }),
})

export const Navigation = cat('Navigation', [
  'search', 'chevron_left', 'chevron_right', 'expand_more', 'keyboard_arrow_up',
  'keyboard_arrow_down', 'arrow_back', 'arrow_upward', 'arrow_drop_down',
  'open_in_new', 'settings', 'notifications', 'help_outline', 'account_tree',
])

export const RowActions = cat('Row Actions', [
  'more_horiz', 'edit', 'edit_note', 'delete', 'delete_outline', 'content_copy',
  'link', 'add_link', 'add', 'add_circle_outline', 'undo', 'redo', 'refresh',
  'archive', 'swap_horiz', 'visibility', 'visibility_off', 'check', 'close',
])

export const DataFilters = cat('Data & Filters', [
  'filter_alt', 'filter_list', 'file_download', 'upload_file', 'attach_file',
  'bar_chart', 'inventory_2', 'fact_check', 'description', 'article',
  'assignment', 'library_add',
])

export const Status = cat('Status', [
  'check_circle', 'task_alt', 'info', 'info_outline', 'warning', 'warning_amber',
  'error', 'error_outline', 'cancel', 'block', 'lock', 'verified_user', 'shield',
  'autorenew', 'schedule',
])

export const EventsHotels = cat('Events & Hotels', [
  'event', 'calendar_today', 'hotel', 'apartment', 'domain', 'king_bed',
  'room_service', 'restaurant', 'smoke_free', 'luggage', 'place', 'explore',
  'celebration', 'groups', 'group', 'person', 'person_add', 'manage_accounts',
])

export const Payments = cat('Payments', [
  'payments', 'credit_card', 'account_balance', 'local_atm', 'receipt_long', 'gavel',
])

export const EmailComms = cat('Email & Comms', [
  'mail', 'mail_outline', 'outgoing_mail', 'send', 'phone', 'notifications_active',
])

export const TextEditor = cat('Text Editor', [
  'format_bold', 'format_italic', 'format_underlined', 'format_list_bulleted',
  'format_list_numbered', 'format_align_left', 'format_align_center',
  'format_align_right', 'format_align_justify', 'format_size', 'format_quote',
  'format_color_text', 'format_clear', 'title',
])

export const Sizes = {
  render: () => ({ setup: () => ({ sizes: ['xs', 'sm', 'md', 'lg', 'xl'] }), template: `
    <div class="row items-end q-gutter-lg">
      <div v-for="s in sizes" :key="s" class="column items-center q-gutter-xs">
        <q-icon name="event" :size="s" color="primary" /><div class="text-caption">{{ s }}</div>
      </div>
    </div>` }),
}
