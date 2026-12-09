/** NAVIGATION / App Bar → custom AppBar.vue (org switcher + search + user menu) */
import AppBar from '../../components/AppBar.vue'

export default {
  id: 'eventpipe-admin-app-chrome-app-bar', title: 'Design System/App Chrome/App Bar',
  component: AppBar,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: `
## Overview
The app bar runs across the top of every screen that sits in the **App Shell**. On the left staff switch organization, and on the right they can search or open their own menu.

## Design
It's 64 px tall and white, and it has a one-pixel bottom border but no shadow. The logo cell at the top of the sidebar is the same height, so the two bottom borders line up as one.

The switcher is the organization's name with a chevron after it. Click it and you get a menu of organizations, with the current one in bold and in the brand blue (\`--ds-color-text-brand\`, #2561FA), and a check beside it.

Search isn't built here. It's the shared **DsSearch** field, and the bar sets it to 300 px wide. The user menu is three items long: Profile, Account settings, Sign out.

## Rules
- Use it as the header of a signed-in app screen. **App Shell** already brings it along.
- Don't use it as a logged-out or marketing header, or as a toolbar inside a page.

## Implementation
\`AppBar.vue\`. Props: \`org\`, \`orgs\`, \`user\` and \`search-placeholder\`. Picking an organization emits \`update:org\`, pressing Enter in the field emits \`search\`, and a click in the user menu emits \`user-action\` with that item's label. Both menus are Quasar's QMenu with a QList inside.
` } },
  },
  argTypes: {
    org: { control: 'text' },
    user: { control: 'text' },
    searchPlaceholder: { control: 'text' },
  },
}

export const Default = {
  args: {
    org: 'Harbor Team Travel',
    user: 'Miles Adler',
    searchPlaceholder: 'Search',
  },
}

export const LongOrgName = {
  args: {
    org: 'Global Sports & Entertainment Group',
    user: 'Alex Rivera',
  },
}
