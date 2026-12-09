<script setup>
/* AuthEnrollSetupKey — the "Can't scan the code?" disclosure.
 *
 * Collapsed by default, because the QR is the path almost everyone takes and an
 * always-visible secret string competes with it for attention. Open, it shows
 * the same secret the QR encodes, grouped in fours with a copy button.
 *
 * It has to exist: a desktop-only setup step cannot be scanned by the
 * phone of a user whose camera is broken, whose authenticator lives in a
 * password manager on the *same* machine, or who is on a locked-down device
 * with no camera permission. Without the manual key those users cannot enrol
 * at all. Klaviyo's older login is the in-repo precedent for the collapsed
 * disclosure as the pattern for a secondary path (references, Appendix).
 */
import { ref } from 'vue'

const props = defineProps({
  /** Base32 TOTP secret. Grouped for reading, copied ungrouped. */
  secret: { type: String, required: true },
})

const open = ref(false)
const copied = ref(false)

/** Grouped in fours: a 32-character unbroken string is unreadable and
 *  mistranscribing one character produces a silent, confusing failure later. */
const grouped = (props.secret.match(/.{1,4}/g) || []).join(' ')

function copy() {
  // Clipboard access throws in an insecure context and in some iframes; a
  // failed copy must not take the disclosure down with it.
  try {
    navigator.clipboard?.writeText(props.secret)
  } catch (_err) { /* the key is on screen — the user can still select it */ }
  copied.value = true
  setTimeout(() => { copied.value = false }, 1800)
}
</script>

<template>
  <div class="authkey">
    <button type="button" class="authkey__toggle" :aria-expanded="open" @click="open = !open">
      <q-icon :name="open ? 'expand_less' : 'expand_more'" size="18px" />
      <span>Can't scan the code?</span>
    </button>

    <div v-if="open" class="authkey__body">
      <p class="authkey__hint">
        In your authenticator app choose <strong>Enter a setup key</strong> and type this in.
        The account name is your EventPipe email.
      </p>
      <div class="authkey__row">
        <code class="authkey__code">{{ grouped }}</code>
        <q-btn flat dense no-caps color="primary" class="authkey__copy"
          :icon="copied ? 'check' : 'content_copy'"
          :label="copied ? 'Copied' : 'Copy'" @click="copy" />
      </div>
      <p class="authkey__hint authkey__hint--tight">
        Time-based, 6 digits, 30-second interval: the defaults in every authenticator app.
      </p>
    </div>
  </div>
</template>

<style scoped>
.authkey { margin-top: 18px; border-top: 1px solid var(--ds-color-border); padding-top: 14px; }

.authkey__toggle {
  display: flex; align-items: center; gap: 6px;
  width: 100%; padding: 0; background: none; border: 0; cursor: pointer;
  font: inherit; font-size: 0.875rem; font-weight: 500; color: var(--ds-color-link);
}
.authkey__toggle:hover span { text-decoration: underline; }

.authkey__body { margin-top: 12px; }
.authkey__hint { margin: 0 0 10px; font-size: 0.8125rem; line-height: 1.55; color: var(--ds-color-text-subtle); }
.authkey__hint--tight { margin: 10px 0 0; font-size: 0.75rem; color: var(--ds-color-text-subtlest); }

.authkey__row {
  display: flex; align-items: center; gap: 8px;
  background: var(--ds-color-surface-sunken);
  border: 1px solid var(--ds-color-border);
  border-radius: var(--ds-radius-md); padding: 10px 8px 10px 12px;
}
.authkey__code {
  flex: 1;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.9375rem; letter-spacing: 0.02em;
  color: var(--ds-color-text); word-break: break-all;
}
/* Fixed width so the label swapping to "Copied" does not shove the key. */
.authkey__copy { min-width: 96px; }
</style>
