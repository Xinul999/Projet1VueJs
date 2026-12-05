<script setup lang="ts">
import {useProductStore} from "@/stores/store.ts";
import ListProduct from "@/components/produit/List-product.vue";

const storeProduct = useProductStore()

</script>

<template>
  <h2>Ma liste du jour - {{storeProduct.counterSelected}} à acheter</h2>
  <list-product
      page="jour"
      :products="storeProduct.getProducts"
      @selectedProduct="product => storeProduct.toggleProducts(product.id)"
  />

</template>

<style scoped>
@media (width <= 48rem) {
  h2 {
    text-align: center;
    margin-block-end: 1rem;
    font-size: 1.2rem;
    color: white;
  }

}

@media (width > 48rem) {
  h2 {
    text-align: center;
    font-size: 1.4rem;
    color: white;
    margin-block-end: 0.6rem;
  }

}
</style>