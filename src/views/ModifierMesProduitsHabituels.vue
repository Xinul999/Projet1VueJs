<script setup lang="ts">
import FormProduct from "@/components/produit/Form-product.vue";
import ListProduct from "@/components/produit/List-product.vue";
import {useProductStore} from "@/stores/store.ts";

const storeProduct = useProductStore()
</script>

<template>
  <h2>Modifier mes produits habituels</h2>
  <FormProduct
      :products="storeProduct.getProducts"
      @addProduct="input => storeProduct.addProduct(input)"
  />
  <list-product
      page="modifier"
      :products="storeProduct.getProducts"
      @upProduct-update="product => storeProduct.upProduct(product.id)"
      @downProduct-update="product => storeProduct.downProduct(product.id)"
      @deleteProduct="product => storeProduct.deleteProduct(product.id)"
  />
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