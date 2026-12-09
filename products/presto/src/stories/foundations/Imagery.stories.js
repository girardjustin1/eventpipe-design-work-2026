// FOUNDATIONS / Imagery — hosted library (loaded at runtime) + local fallback.
import { ref } from 'vue'
import DsUnsplashImage from '../../components/DsUnsplashImage.vue'
import { loadImagery } from '../../lib/imagery.js'

export default {
  title: 'Design System/Foundations/Imagery',
  id: 'presto-booking-foundations-imagery',
  tags: ['autodocs'],
  parameters: { docs: { description: { component: `
## Overview
The **sample hotel photos** used across the mock-ups: 50 generated images in ten
categories, plus one guest portrait from Unsplash, kept in \`products/shared/hotel/\` and listed in \`manifest.local.json\`.
They do not show real hotels.

Each category list is ordered by hotel style (city, suburban, beach, boutique,
lodge, airport, desert, lakeside, convention, veranda). A hotel card takes the same
position from the exterior, lobby and rooms lists, so its three photos match.

Set \`VITE_IMAGERY_URL\` to a hosted copy with the same manifest format to load
photos from there instead.

## Use it in code
\`\`\`js
import { loadImagery, randomImage } from '@/lib/imagery.js'
const lib = await loadImagery()   // { rooms:[{url,alt,...}], ... }
randomImage('pool')?.url          // instant pick for prototypes
\`\`\`

` } } },
}

/** The library, grouped by category. */
export const Library = {
  render: () => ({
    setup() {
      const data = ref({})
      const loading = ref(true)
      loadImagery().then((d) => { data.value = d; loading.value = false }).catch(() => { loading.value = false })
      return { data, loading }
    },
    template: `
      <div v-if="loading" class="text-grey-7">Loading imagery…</div>
      <div v-else style="display:flex;flex-direction:column;gap:12px">
        <div v-for="(imgs, cat) in data" :key="cat">
          <div class="text-subtitle2 text-capitalize" style="margin-bottom:6px">{{ cat }}
            <span class="text-caption text-grey-7">({{ imgs.length }})</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));grid-auto-rows:110px;gap:8px">
            <div v-for="(img,i) in imgs" :key="i" :title="img.credit"
                 :style="{ borderRadius:'8px', backgroundImage:'url('+img.url+')', backgroundSize:'cover', backgroundPosition:'center', position:'relative' }">
              <span style="position:absolute;left:6px;bottom:4px;color:#fff;font-size:10px;text-shadow:0 1px 2px rgba(0,0,0,.7)">{{ img.credit }}</span>
            </div>
          </div>
        </div>
      </div>`,
  }),
}

/** Live API image, for prototypes. One request, to stay inside the rate limit. */
export const Live = {
  parameters: { docs: { description: { story: 'Dynamic Unsplash fetch via DsUnsplashImage (needs an API key).' } } },
  render: () => ({
    components: { DsUnsplashImage },
    template: `<div style="max-width:480px"><ds-unsplash-image query="hotel suite" :ratio="16/9" /></div>`,
  }),
}
