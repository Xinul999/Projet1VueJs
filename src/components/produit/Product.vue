<script setup lang="ts">

</script>

<template>
  <div>
    <slot></slot>
  </div>

</template>

<style scoped>
@media (width <= 768px) {
  .commun-product-to-find{
    width: 24px;
    height: 24px;
  }
}
div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;

  :slotted(.commun-product){
    color: white;
  }
  :slotted(.commun-product-to-find) {
    color: var(--selected);
  }

}
</style>