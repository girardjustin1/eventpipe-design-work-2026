<script setup>
/* AuthResetNotice — the inline notice used on the forgot / set-password cards.
 *
 * Three tones:
 *  - 'success' — a finished action the user should know about (the "Your
 *    password has been set" line on the sign-in card after REQ-171).
 *  - 'info'    — neutral, factual (who invited you, how long a link lasts).
 *  - 'advisory'— amber, accepted-but-imperfect. Distinct from an error on
 *    purpose: red plus a disabled button tells the user to go back and fix
 *    something the product has already accepted.
 *
 * Lives here rather than in src/css/staff-sign-in.scss because only these cards
 * use it; the shared shell file stays the shell.
 */
import { computed } from 'vue'

const props = defineProps({
  tone: { type: String, default: 'info' }, // success | info | advisory
})

const ICON = { success: 'check_circle', info: 'info', advisory: 'error_outline' }
const icon = computed(() => ICON[props.tone] || 'info')
</script>

<template>
  <!-- role=status: the success notice is the first thing on a page the user
       was just redirected to, and a screen reader should say why they are here. -->
  <div class="authrn" :class="'authrn--' + tone" role="status">
    <!-- Decorative: the sentence carries the meaning. -->
    <q-icon :name="icon" size="18px" class="authrn__icon" aria-hidden="true" />
    <div><slot /></div>
  </div>
</template>

<style scoped>
.authrn {
  display: flex;
  align-items: flex-start;
  gap: 9px;
  margin: 0 0 18px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: var(--ds-radius-md);
  font-size: 0.875rem;
  line-height: 1.5;
  text-align: left;
}
.authrn__icon { flex: none; margin-top: 1px; }
.authrn--success {
  background: var(--ds-color-background-success);
  border-color: var(--ds-color-background-success-bold);
  color: var(--ds-color-text);
}
.authrn--success .authrn__icon { color: var(--ds-color-text-success); }
.authrn--info {
  background: var(--ds-color-surface-sunken);
  border-color: var(--ds-color-border);
  color: var(--ds-color-text-subtle);
}
.authrn--advisory {
  background: var(--ds-color-background-warning);
  color: var(--ds-color-text-warning);
}
</style>
