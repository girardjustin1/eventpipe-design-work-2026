<script setup>
/* AuthCodeInput — the 6-digit verification code control.
 *
 * Six SEPARATE boxes on screen, ONE real input underneath. The boxes are
 * painted; a single visually-hidden <input> owns the value, the caret, paste,
 * autofill (autocomplete="one-time-code") and the mobile numeric keyboard.
 * That split is the whole trick: truly separate <input>s are where paste
 * breaks — the browser drops the whole string into box one and the user
 * retypes it — so the separation is visual only. (Until 2026-09-29 the boxes
 * were also drawn as one joined bar; they were pulled apart at the user's
 * request to read as distinct, more engaging slots.)
 *
 * Paste is handled explicitly because a code arriving by email (the launch
 * factor, REQ-175) or from an authenticator app (later, REQ-173) is almost
 * always pasted, never typed.
 *
 * What makes it feel alive, all from DS colour + motion tokens:
 *   · grouped 3 · 3 with a small dash, the way codes are read aloud;
 *   · the box you're on lifts, gets the focus ring and a blinking caret;
 *   · each digit pops in as it lands; filled boxes take the brand tint;
 *   · a full code runs a quick left-to-right wave — "ready to verify";
 *   · an error turns the boxes red and gives the row one short shake.
 * Every animation is dropped under prefers-reduced-motion.
 *
 * Responsive: boxes share the row (flex, min-width 0) up to a 60px cap, keep a
 * 5:6 aspect, and the digit size scales with them.
 */
import { computed, ref } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' },
  length: { type: Number, default: 6 },
  /** Error styling (red boxes + one shake); the message is rendered by the step. */
  error: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  autofocus: { type: Boolean, default: false },
  /** id of the element describing the field (hint or error), forwarded to the
   *  real input so screen readers hear it: attributes on the component would
   *  otherwise land on the wrapper div, not on the input. */
  describedby: { type: String, default: '' },
})
const emit = defineEmits(['update:modelValue', 'complete'])

const field = ref(null)
const focused = ref(false)

const digits = computed(() =>
  Array.from({ length: props.length }, (_, i) => props.modelValue[i] || '')
)
/** The box the caret is "in" — the first empty one, or the last when full. */
const caretAt = computed(() => Math.min(props.modelValue.length, props.length - 1))
/** Index the 3 · 3 dash sits before; even lengths of 6+ only. */
const splitAt = computed(() => (props.length >= 6 && props.length % 2 === 0 ? props.length / 2 : -1))
const complete = computed(() => props.modelValue.length === props.length && !props.error && !props.disabled)

function onInput(e) {
  const clean = String(e.target.value || '').replace(/\D/g, '').slice(0, props.length)
  emit('update:modelValue', clean)
  if (clean.length === props.length) emit('complete', clean)
}
</script>

<template>
  <div class="authci"
    :class="{ 'is-error': error, 'is-disabled': disabled, 'is-complete': complete, 'is-focused': focused }"
    @click="field?.focus()">
    <input
      ref="field"
      class="authci__input"
      :value="modelValue"
      :disabled="disabled"
      :autofocus="autofocus"
      inputmode="numeric"
      autocomplete="one-time-code"
      :maxlength="length"
      aria-label="Verification code"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedby || undefined"
      @input="onInput"
      @focus="focused = true"
      @blur="focused = false" />

    <div class="authci__slots" aria-hidden="true">
      <template v-for="(d, i) in digits" :key="i">
        <span v-if="i === splitAt" class="authci__sep" />
        <span class="authci__slot" :style="{ '--i': i }"
          :class="{ 'is-filled': !!d, 'is-active': focused && i === caretAt && !disabled }">
          <!-- Keyed on the digit so a changed digit re-mounts and pops again. -->
          <span v-if="d" :key="`${i}-${d}`" class="authci__digit">{{ d }}</span>
          <span v-else-if="focused && i === caretAt && !disabled" class="authci__caret" />
        </span>
      </template>
    </div>
  </div>
</template>

<style scoped>
.authci { position: relative; display: block; cursor: text; }

/* The real input: invisible, covering the boxes so a tap anywhere focuses it.
   `[disabled]` needs the !important — Quasar ships a global
   `[disabled] { opacity: .6 !important }` that otherwise wins, and the input's
   own digits then showed through the painted boxes in the disabled state. */
.authci__input,
.authci .authci__input[disabled] {
  position: absolute; inset: 0; width: 100%; height: 100%;
  opacity: 0 !important; border: 0; padding: 0; font: inherit;
  color: transparent; -webkit-text-fill-color: transparent; caret-color: transparent;
}

/* Padding + equal negative margin: room for the active box's lift and focus
   ring (and the shake) so no container with overflow:hidden can clip them,
   without changing the component's footprint. */
.authci__slots { display: flex; align-items: center; gap: 10px; padding: 6px 4px; margin: -6px -4px; }

.authci__slot {
  position: relative;
  flex: 1 1 0; min-width: 0; max-width: 60px; aspect-ratio: 5 / 6;
  display: flex; align-items: center; justify-content: center;
  border: 1.5px solid var(--ds-color-border-bold);
  border-radius: var(--ds-radius-md);
  background: var(--ds-color-background-input);
  font-size: clamp(1.25rem, 0.9rem + 1.2vw, 1.75rem); font-weight: 700;
  color: var(--ds-color-text); font-variant-numeric: tabular-nums;
  transition:
    border-color var(--ds-duration-fast) var(--ds-ease-standard),
    background var(--ds-duration-fast) var(--ds-ease-standard),
    box-shadow var(--ds-duration-fast) var(--ds-ease-standard),
    transform var(--ds-duration-fast) var(--ds-ease-standard);
}
.authci__slot:hover { border-color: var(--ds-color-border-focused); }

.authci__sep {
  flex: none; width: 10px; height: 2px; border-radius: 1px;
  background: var(--ds-color-border-bold);
}

/* Filled — the brand tint says "this one's done". */
.authci__slot.is-filled {
  border-color: var(--ds-color-border-brand);
  background: var(--ds-color-background-brand-subtlest);
}

/* The box you're on lifts and gets the focus ring. */
.authci__slot.is-active {
  border-color: var(--ds-color-border-focused);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ds-color-border-focused) 22%, transparent);
  transform: translateY(-2px);
}

.authci__caret {
  width: 2px; height: 42%; border-radius: 1px;
  background: var(--ds-color-background-brand-bold);
  animation: authci-blink 1s steps(1) infinite;
}
.authci__digit { display: inline-block; animation: authci-pop var(--ds-duration-base) var(--ds-ease-emphasized) both; }

/* A full code: one left-to-right wave. */
.authci.is-complete .authci__slot {
  animation: authci-wave 420ms var(--ds-ease-emphasized) both;
  animation-delay: calc(var(--i) * 45ms);
}

/* Error: red boxes, one short shake of the row. */
.authci.is-error .authci__slot {
  border-color: var(--ds-color-background-danger-bold);
  background: var(--ds-color-background-danger);
}
.authci.is-error .authci__slot.is-active {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--ds-color-background-danger-bold) 22%, transparent);
}
.authci.is-error .authci__slots { animation: authci-shake 360ms var(--ds-ease-standard) both; }

/* Disabled: muted, not translucent — nothing underneath may show through. */
.authci.is-disabled { cursor: not-allowed; }
.authci.is-disabled .authci__slot {
  border-color: var(--ds-color-border-disabled);
  background: var(--ds-color-surface-sunken);
  color: var(--ds-color-text-subtle);
}
.authci.is-disabled .authci__sep { background: var(--ds-color-border-disabled); }

@keyframes authci-blink { 50% { opacity: 0; } }
@keyframes authci-pop {
  from { opacity: 0; transform: scale(0.4) translateY(4px); }
  60% { opacity: 1; transform: scale(1.14); }
  to { opacity: 1; transform: scale(1); }
}
@keyframes authci-wave {
  0%, 100% { transform: translateY(0); }
  40% { transform: translateY(-5px); }
}
@keyframes authci-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(5px); }
  60% { transform: translateX(-3px); }
  80% { transform: translateX(2px); }
}

@media (prefers-reduced-motion: reduce) {
  .authci__slot, .authci__digit, .authci__caret, .authci__slots,
  .authci.is-complete .authci__slot { animation: none !important; transition: none; }
  .authci__slot.is-active { transform: none; }
}
</style>
