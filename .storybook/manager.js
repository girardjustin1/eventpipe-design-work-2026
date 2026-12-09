/* Storybook manager: the sidebar brand, which sections start open, status dots
 * beside Presto's request folders, and the admin's "Implementation" panel. */
import React, { useState } from 'react'
import { addons, types, useParameter } from 'storybook/manager-api'
import { SyntaxHighlighter } from 'storybook/internal/components'
import { create } from 'storybook/theming'
import { STATUSES, STATUS_BY_FOLDER } from '../products/presto/src/stories/start-here/status.js'

const h = React.createElement

/* Navy #01113E is the one colour both products share: Presto's action colour
 * and the admin's app chrome. The logo is served from .storybook/static; the
 * path is relative so it also resolves under a GitHub Pages sub-path. */
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'EventPipe · Product design case study',
    brandImage: './eventpipe-logo.svg',
    brandUrl: './',
    brandTarget: '_self',
    colorPrimary: '#01113E',
    colorSecondary: '#01113E',
  }),
  sidebar: {
    // Every root starts open, so both products are visible on a first visit.
    collapsedRoots: [],
    renderLabel: (item) => {
      const key = STATUS_BY_FOLDER[item.name]
      const status = key && STATUSES[key]
      if (!status) return item.name
      return h('span', { className: 'ep-status', title: status.label },
        item.name,
        h('span', { className: 'ep-status__dot', style: { background: status.color }, 'aria-label': status.label, role: 'img' }))
    },
  },
})

/* ---------------------------------------------------------------------------
 * "Implementation" panel: a story's Vue + Quasar reference source, as
 * collapsible sections. A story opts in with
 *   parameters.implementation = { intro?, files: [{ name, lang, code }] }
 * (the code strings are imported `?raw` in the story, so they never drift). */
const PANEL_ID = 'eventpipe-impl/panel'

function Accordion({ file, open, onToggle }) {
  return h('div', { style: { borderBottom: '1px solid #E1E4E8' } }, [
    h('button', {
      key: 'h', onClick: onToggle,
      style: {
        display: 'flex', alignItems: 'center', gap: '8px', width: '100%', padding: '10px 14px',
        border: 0, background: open ? '#F6F8FA' : 'transparent', cursor: 'pointer',
        font: 'inherit', fontSize: '13px', fontWeight: 600, color: '#24292F', textAlign: 'left',
      },
    }, [
      h('span', { key: 'c', style: { display: 'inline-block', width: '10px', color: '#6E7781', transform: open ? 'rotate(90deg)' : 'none', transition: 'transform .12s' } }, '▶'),
      h('span', { key: 'n', style: { fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace' } }, file.name),
    ]),
    open && h('div', { key: 'b', style: { maxHeight: '460px', overflow: 'auto' } },
      h(SyntaxHighlighter, { language: file.lang || 'typescript', copyable: true, bordered: false, padded: true }, file.code)),
  ])
}

function ImplPanel() {
  const impl = useParameter('implementation', null)
  const [openName, setOpenName] = useState(null)
  if (!impl || !impl.files || !impl.files.length) {
    return h('div', { style: { padding: '16px', fontSize: '13px', color: '#6E7781' } },
      'No implementation reference for this story.')
  }
  const active = openName ?? impl.files[0].name
  return h('div', { style: { fontSize: '13px' } }, [
    impl.intro && h('div', { key: 'i', style: { padding: '12px 14px', color: '#57606A', borderBottom: '1px solid #E1E4E8' } }, impl.intro),
    ...impl.files.map((f) =>
      h(Accordion, { key: f.name, file: f, open: active === f.name, onToggle: () => setOpenName(active === f.name ? '' : f.name) })),
  ])
}

addons.register(PANEL_ID, () => {
  addons.add(PANEL_ID, {
    type: types.PANEL,
    title: 'Implementation',
    match: ({ viewMode }) => viewMode === 'story',
    render: ({ active }) => (active ? h(ImplPanel) : null),
  })
})

/* ---- Folders that start open ---------------------------------------------------
   Storybook opens roots but leaves every folder inside them closed. These are the
   folders a first-time visitor is most likely to want, so they open on load.
   Only folders are listed: opening one never changes the page being shown. */
const OPEN_ON_LOAD = [
  'presto-booking-design-system',
  'presto-booking-user-journey',
  'presto-booking-edge-cases',
  'presto-booking-design-requests',
  'eventpipe-admin-design-system',
  'eventpipe-admin-app-screens',
  'eventpipe-admin-design-requests',
]
// One folder per pass: the sidebar applies each click to the state it rendered
// with, so several clicks in the same tick would keep only the last.
function openFolders(attempt = 0) {
  let waiting = false
  for (const id of OPEN_ON_LOAD) {
    const row = document.querySelector(`[data-item-id="${id}"]`)
    if (!row) { waiting = true; continue }
    if (row.getAttribute('aria-expanded') === 'false') {
      ;(row.querySelector('button') || row).click()
      waiting = true
      break
    }
  }
  if (waiting && attempt < 80) setTimeout(() => openFolders(attempt + 1), 150)
}
addons.register('case-study/open-folders', () => openFolders())
