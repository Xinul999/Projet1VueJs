<script setup lang="ts">
import FormProduct from "@/components/produit/Form-product.vue";
import ListProduct from "@/components/produit/List-product.vue";
import {useProductStore} from "@/stores/store.ts";
/* Pour avoir acces aux produits permet de partager les produits dans l'application */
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

<style scoped src="../assets/style.css"></style>
