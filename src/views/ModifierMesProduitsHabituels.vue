<script setup lang="ts">
import FormProduct from "@/components/produit/Form-product.vue";
import ListProduct from "@/components/produit/List-product.vue";


</script>

<template>
  <h2>Modifier mes produits habituels</h2>
  <FormProduct></FormProduct>
  <list-product type="modifier"></list-product>
</template>

<style scoped>
@media (width <= 48rem) {
  h2 {
    text-align: center;
    margin-block-end: 0.8rem;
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