<script setup lang="ts">
import {useProductStore} from "@/stores/store.ts";
import Product from "@/components/produit/Product.vue";
import type {ProductInterface} from "@/types/ProductInterface.ts";
import ListProduct from "@/components/produit/List-product.vue";

const store = useProductStore()

</script>

<template>
  <h2>Ma liste du jour - {{store.counterSelected}} à acheter</h2>
  <list-product type="jour"></list-product>

</template>

<style scoped>
@media (width <= 48rem) {
  h2 {
    margin-block: 1rem;
    margin-inline: 0.8rem;
    font-size: 1.2rem;
    color: white;
  }

}

@media (width > 48rem) {
  h2 {
    font-size: 1.4rem;
    color: white;
    margin-block: 0.8rem;
  }

}
</style>