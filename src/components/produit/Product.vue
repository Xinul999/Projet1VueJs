<script setup lang="ts"></script>

<template>
  <div>
    <slot></slot>
  </div>

</template>

<style scoped>
@media (width <= 768px) {
  :slotted(.commun-product-to-find){
    width: 1.5rem; /* 24 px*/
    height: 1.5rem;
  }
  :slotted(.basket){
    width: 1.875rem; /*30 px*/
    height: 1.875rem;
    color: rgba(255 255 255 / 40%);
    cursor: pointer;
  }
}
div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;

  :slotted(a){
    color: white;
  }
  :slotted(.commun-product),
  :slotted(.commun-product-to-find){
    color: var(--selected);
  }

}
</style>