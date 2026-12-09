/** PAGES / 11 Companies → compact resource-card list, from production. */
import { page } from './_shell'
import DsPageToolbar from '../../components/DsPageToolbar.vue'
import DsThumbnail from '../../components/DsThumbnail.vue'

// Sample company logos from src/assets/logo/partners/.
const companyLogos = Object.entries(import.meta.glob('../../assets/logo/partners/*.{png,jpg,jpeg}', { eager: true, import: 'default' }))
  .filter(([path]) => !path.includes('harbor-team-travel'))
  .map(([, src]) => src)

export default { id: 'eventpipe-admin-pages-11-companies', title: 'App Screens/Admin Pages/11 Companies', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }

const companies = [
  { name: 'Alder Sports Group LLC', location: 'Norfolk, VA', website: 'https://aldersports.example' },
  { name: 'Crestline Sports Travel', location: 'Cedar Falls, NC', website: 'https://crestlinetravel.example/' },
  { name: 'Northpeak Sports', location: 'Victoria, BC', website: 'northpeaksports.example' },
  { name: 'Prairie Housing', location: 'Wichita, KS', website: 'https://prairiehousing.example' },
  { name: 'Gold Line Sports', location: 'City, AL', website: 'https://goldlinesports.example' },
  { name: 'Capitol Travel LLC', location: 'Richmond, VA', website: 'https://capitoltravel.example' },
  { name: 'Meridian Sport', location: 'Irvine, CA', website: 'meridiansport.example' },
  { name: 'Institute of Applied Leadership', location: 'Albany, NY', website: 'https://ial.example' },
  { name: 'High Desert Balloon Festival, Inc', location: 'Santa Fe, NM', website: 'https://highdesertballoons.example' },
  { name: 'Aldgate Conference Planning', location: 'Annapolis, MD', website: 'https://aldgateplanning.example' },
]

export const Companies = page({
  active: 'companies',
  components: { DsPageToolbar, DsThumbnail },
  setup: () => ({ companies, companyLogos }),
  slot: `
    <div style="padding:24px 28px 0; background:var(--ds-color-surface);">
      <ds-page-toolbar title="Companies" :count="176">
        <template #search>
          <q-input outlined dense placeholder="Search" style="max-width:520px" hide-bottom-space>
            <template #append><q-icon name="search" /></template>
          </q-input>
        </template>
        <template #actions>
          <q-btn unelevated no-caps color="primary" label="Add Company" />
        </template>
      </ds-page-toolbar>
    </div>

    <div style="padding:20px 28px 28px; background:var(--ds-color-surface-sunken); min-height:100%;">
      <div class="column q-gutter-md">
        <div v-for="(c, i) in companies" :key="c.name"
          style="display:flex; align-items:center; gap:20px; padding:16px 20px; background:var(--ds-color-surface); border:1px solid var(--ds-color-border-container); border-radius:var(--ds-radius-lg);">
          <ds-thumbnail size="lg" fit="contain" :src="companyLogos[i % companyLogos.length]" />
          <div style="flex:1; min-width:0;">
            <a href="#" class="text-primary" style="text-decoration:none; font-size:1.0625rem; font-weight:700;" @click.prevent>{{ c.name }}</a>
            <div style="color:var(--ds-color-text-subtle); font-size:0.9375rem; margin-top:2px;">{{ c.location }}</div>
            <div style="font-size:0.9375rem; margin-top:2px;"><span style="font-weight:700;">Website:</span> <span style="color:var(--ds-color-text-subtle);">{{ c.website }}</span></div>
          </div>
          <q-btn flat round dense icon="more_horiz" color="grey-7" />
        </div>
      </div>
    </div>`,
})
