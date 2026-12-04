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