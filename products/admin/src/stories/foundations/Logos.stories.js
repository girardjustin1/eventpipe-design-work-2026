/** FOUNDATIONS / Logos: the EventPipe logo and its color variants. */
import logoColor from '../../assets/logo/eventpipe-logo.svg'
import logoWhite from '../../assets/logo/eventpipe-logo-fff.svg'
import logoBlack from '../../assets/logo/eventpipe-logo-000.svg'
import partnerCrestline from '../../assets/logo/crestline.png'
import partnerHTT from '../../assets/logo/harbor-team-travel.png'
import partnerWayline from '../../assets/logo/wayline.png'
// All partner logos in the partners folder, auto-imported. The Crestline file
// there is a byte-identical duplicate of the one above, so it is filtered out.
const batchLogos = import.meta.glob('../../assets/logo/partners/*.{png,jpg,jpeg}', { eager: true, import: 'default' })
const batchPartners = Object.entries(batchLogos)
  .filter(([path]) => !path.includes('02-crestline-sports-travel'))
  .map(([, src]) => src)

export default {
  id: 'eventpipe-admin-foundations-logos', title: 'Design System/Foundations/Logos',
  // The Docs page is the hand-written MDX beside this file, not autodocs.
  tags: [],
  parameters: {
    docs: { description: { component: `
## Overview
The EventPipe wordmark comes in three variants. Pick one by the surface it sits on, so the mark keeps its contrast.

## Rules
- **Full color** is the default. Use it on white and light surfaces (\`--ds-color-surface\`).
- **White (reversed)** goes on the dark navy chrome and sidebar (\`--ds-color-surface-sidebar\`, #01113E) and on photography.
- **Black (mono)** is for one-color contexts, print and watermarks.
- Scale it in proportion, keep clear space around it, and don't recolor it outside these variants.

## Implementation
The files are in \`src/assets/logo/\`, and the native artwork is 128×33.
` } },
  },
}

const chip = (label, bg, src, border) => `
  <div style="display:flex; flex-direction:column; gap:12px;">
    <div style="height:120px; display:flex; align-items:center; justify-content:center;
      background:${bg}; border-radius:12px; ${border ? 'border:1px solid var(--ds-color-border);' : ''}">
      <img src="${src}" alt="EventPipe logo, ${label}" style="width:180px; height:auto;" />
    </div>
    <div style="font-size:0.8125rem; color:var(--ds-color-text-subtle);">${label}</div>
  </div>`

export const Variants = {
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(220px,1fr)); gap:20px; max-width:760px;">
        ${chip('Full color · on light', 'var(--ds-color-surface)', logoColor, true)}
        ${chip('White · on navy chrome', 'var(--ds-color-surface-sidebar)', logoWhite, false)}
        ${chip('Black · mono', 'var(--ds-color-surface)', logoBlack, true)}
      </div>`,
  }),
}

export const Sizes = {
  render: () => ({
    template: `
      <div style="display:flex; align-items:flex-end; gap:32px; flex-wrap:wrap;">
        <img src="${logoColor}" alt="EventPipe" style="width:96px; height:auto;" />
        <img src="${logoColor}" alt="EventPipe" style="width:140px; height:auto;" />
        <img src="${logoColor}" alt="EventPipe" style="width:200px; height:auto;" />
      </div>`,
  }),
}

/** Partner logos: co-brands displayed alongside EventPipe (e.g. in the org
 *  switcher, partner pages, or reports). Shown on white cards with even sizing. */
const partnerCard = (label, src) => `
  <div style="display:flex; flex-direction:column; gap:12px;">
    <div style="height:120px; display:flex; align-items:center; justify-content:center;
      background:var(--ds-color-surface); border:1px solid var(--ds-color-border); border-radius:12px; padding:20px;">
      <img src="${src}" alt="${label || 'Partner logo'}" style="max-width:100%; max-height:72px; height:auto; width:auto;" />
    </div>
    ${label ? `<div style="font-size:0.8125rem; color:var(--ds-color-text-subtle);">${label}</div>` : ''}
  </div>`

export const Partners = {
  parameters: { docs: { description: { story: 'Sample partner logos, shown alongside EventPipe. The partner companies are invented sample data. A logo added to `src/assets/logo/partners/` appears here with no code change.' } } },
  render: () => ({
    template: `
      <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:20px; max-width:920px;">
        ${partnerCard('Crestline Sports Travel', partnerCrestline)}
        ${partnerCard('Harbor Team Travel', partnerHTT)}
        ${partnerCard('Wayline', partnerWayline)}
        ${batchPartners.map((src) => partnerCard('', src)).join('')}
      </div>`,
  }),
}
