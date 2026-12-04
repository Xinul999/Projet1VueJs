<script setup lang="ts">
import {useProductStore} from "@/stores/store"
import type {ProductInterface} from "@/types/ProductInterface.ts";
import Product from "@/components/produit/Product.vue";
import ListProduct from "@/components/produit/List-product.vue";


const store = useProductStore()

</script>

<template>
  <h2>Mes produits habituels </h2>
  <list-product type="habituel"></list-product>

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