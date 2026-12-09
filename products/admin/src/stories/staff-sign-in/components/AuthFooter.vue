<script setup>
/* AuthFooter — the bottom of the auth panel: "Terms and Conditions" left,
 * "EventPipe © 2026" right. */
</script>

<template>
  <footer class="authft">
    <a href="#" class="authft__link">Terms and Conditions</a>
    <span>EventPipe © 2026</span>
  </footer>
</template>

<style scoped>
.authft {
  display: flex; align-items: center; justify-content: space-between; gap: 16px;
  height: 56px; flex: none;
  font-size: 0.8125rem; color: var(--ds-color-text-subtle);
}
.authft__link { color: var(--ds-color-text-subtle); text-decoration: none; }
.authft__link:hover { color: var(--ds-color-link); text-decoration: underline; }
</style>
