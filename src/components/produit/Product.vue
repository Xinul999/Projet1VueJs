<script setup lang="ts">
</script>

<template>
  <div>
    <slot></slot>
  </div>

</template>

<style scoped>
@media (width <= 768px) {
  :slotted(.commun-product-to-find),
  :slotted(.arrow-up),
  :slotted(.arrow-down),
  :slotted(.bin){
    width: 1.5rem; /* 24 px*/
    height: 1.5rem;
    cursor: pointer;
  }
  :slotted(.basket){
    width: 1.875rem; /*30 px*/
    height: 1.875rem;
    color: rgba(255 255 255 / 40%);
    cursor: pointer;
  }
  :slotted(.arrow-up),
  :slotted(.arrow-down){
    color: white;
  }
  :slotted(.bin){
    fill: rgba(255 100 100 / 100%);
  }
}
div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;

  :slotted(.container-navigation){
    display: flex;
    gap: 0.4rem;
  }
  :slotted(a){
    color: white;
  }
  :slotted(.commun-product),
  :slotted(.commun-product-to-find){
    color: var(--selected);
  }

}
</style>