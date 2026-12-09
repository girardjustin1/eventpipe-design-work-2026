<script setup>
/* AuthSplit — the shared auth shell: a white panel on the left, a shader
 * showcase on the right. Every pre-login step in Staff Sign-in renders in it,
 * through authStep() in _account.js.
 *
 * Left panel, top to bottom: AuthTopBar (wordmark + "Get support"), the step's
 * content column (default slot) pinned high so it grows downward, the
 * `footnote` slot at the bottom of that column (authStep puts the
 * anti-phishing line there), and AuthFooter.
 *
 * Right: AuthShowcase — the shader ground, two frosted cards chosen by
 * `showcase`, and a headline. Illustration only; it is aria-hidden apart from
 * its headline.
 *
 * The panel's right-hand corners are rounded by --auth-panel-radius (32px,
 * defined once in src/css/staff-sign-in.scss). That is a deliberate,
 * user-requested exception to the DS 4px radius scale for this layout only;
 * everything inside the panel and the showcase cards stays on DS radius tokens.
 * The showcase is pulled left under the panel by the same radius, so the
 * corner cut-outs show the shader, not a flat backdrop.
 *
 * Layout adapted on 2026-09-29 from the (removed) Hotel Partner concept's
 * split screen, with the hotel content taken out. Desktop only.
 */
import { ref } from 'vue'
import AuthTopBar from './AuthTopBar.vue'
import AuthFooter from './AuthFooter.vue'
import AuthSupportModal from './AuthSupportModal.vue'
import AuthShowcase from './AuthShowcase.vue'

const props = defineProps({
  supportEmail: { type: String, required: true },
  /** Which pair of cards the right panel shows: see AuthShowcase. */
  showcase: { type: String, default: 'platform' },
  /** Shader variant for the right panel: 'depth' | 'liquid' | 'wave'. */
  variant: { type: String, default: 'liquid' },
  forceFallback: { type: Boolean, default: false },
  /** The ground is pale, so the showcase headline runs in dark ink. */
  light: { type: Boolean, default: false },
  /** Show the showcase's frosted cards. Off for video grounds that bring their own. */
  cards: { type: Boolean, default: true },
  /** Passed to AuthShowcase: overrides its headline for one story. */
  headline: { type: String, default: '' },
  supportOpen: { type: Boolean, default: false },
})
const open = ref(props.supportOpen)
</script>

<template>
  <div class="authsp">
    <div class="authsp__panel">
      <div class="authsp__bar"><AuthTopBar @support="open = true" /></div>
      <main class="authsp__body">
        <div class="authsp__col">
          <div class="authsp__content"><slot /></div>
          <div v-if="$slots.footnote" class="authsp__foot"><slot name="footnote" /></div>
        </div>
      </main>
      <div class="authsp__bar"><AuthFooter /></div>
    </div>
    <AuthShowcase class="authsp__show" :showcase="showcase" :variant="variant"
      :force-fallback="forceFallback" :light="light" :cards="cards" :headline="headline">
      <template v-if="$slots.ground" #ground><slot name="ground" /></template>
    </AuthShowcase>
    <AuthSupportModal v-model="open" :email="supportEmail" />
  </div>
</template>

<style scoped>
.authsp {
  display: grid;
  /* Widened 2026-09-29 at the user's request (was minmax(560px, 44%)). */
  grid-template-columns: minmax(640px, 52%) 1fr;
  min-height: 100vh;
  /* Behind the showcase only while it loads; the shader or its fallback
     covers it. The navy is the DS app-chrome token. */
  background: var(--ds-color-surface-sidebar);
}
.authsp__panel {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--ds-color-surface);
  border-radius: 0 var(--auth-panel-radius) var(--auth-panel-radius) 0;
  box-shadow: var(--ds-shadow-4);
  /* Generous gutters on every side (user request 2026-09-29 — the logo, Get
     support, Terms and © were sitting 48px from the edges). They scale with the
     viewport and are shared by the top bar, the body and the footer, so all
     three line up on one left and one right edge. */
  --auth-gutter-x: clamp(64px, 6.5vw, 120px);
  --auth-gutter-y: clamp(36px, 5vh, 64px);
  padding-block: var(--auth-gutter-y);
}
.authsp__bar { padding: 0 var(--auth-gutter-x); }
.authsp__body { flex: 1 1 auto; display: flex; padding: clamp(64px, 10vh, 120px) var(--auth-gutter-x) 32px; }
/* Pinned high rather than centred: the column grows downward as errors and
   escape hatches appear, instead of jumping as it re-centres. */
.authsp__col { width: 100%; max-width: 440px; margin: 0 auto; display: flex; flex-direction: column; }
.authsp__content { flex: none; }
/* The footnote sits at the bottom of the column, above the footer, and never
   closer than 32px to the content above it. */
.authsp__foot { margin-top: auto; padding-top: 32px; }
/* Tuck the showcase under the panel's rounded edge so the corners show ground. */
.authsp__show { margin-left: calc(-1 * var(--auth-panel-radius)); }
</style>
