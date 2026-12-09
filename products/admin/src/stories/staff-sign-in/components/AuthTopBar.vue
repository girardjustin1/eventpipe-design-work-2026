<script setup>
/* AuthTopBar — the top of the auth panel: the EventPipe wordmark left, "Get
 * support" right. The wordmark is AuthBrand — the real logo from src/assets,
 * never a mark drawn here — and it lives here, once, instead of at the top of
 * every step's markup.
 */
import AuthBrand from './AuthBrand.vue'

defineEmits(['support'])
</script>

<template>
  <header class="authtb">
    <AuthBrand />
    <q-btn outline no-caps color="primary" icon="help_outline" label="Get support"
      class="authtb__support" aria-haspopup="dialog" @click="$emit('support')" />
  </header>
</template>

<style scoped>
.authtb {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  height: 72px;
  flex: none;
}
.authtb__support { font-weight: 600; }
</style>
