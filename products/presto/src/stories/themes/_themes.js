// What every sample event theme shares. The six sample events themselves are in
// _campaigns.js.
//
// A theme sets five things:
//   brand       the housing company's name in the top bar
//   event       the event's name, dates and copy
//   logo        the event's emblem in the banner
//   banner      the photo behind the banner
//   color       the brand color for buttons, links and outlines

/** The CSS variables a theme sets on its page. `color` is the brand color and
 *  `tint` its pale background. Both come from the theme; nothing else changes. */
export const themeVars = (t) => ({
  '--q-primary': t.color,
  '--ds-color-text-brand': t.color,
  '--ds-color-link': t.color,
  '--ds-color-border-brand': t.color,
  '--ds-color-background-brand-bold': t.color,
  '--ds-color-background-selected-bold': t.color,
  '--ds-color-background-brand-subtlest': t.tint,
  '--ds-color-background-selected': t.tint,
  '--ds-palette-navy-900': t.color,
  '--ds-palette-navy-700': t.color,
  '--ds-palette-navy-100': t.tint,
  '--ds-palette-navy-50': t.tint,
})
