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

<style scoped src="../assets/style.css"></style>