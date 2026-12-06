<script setup lang="ts">
import { useProductStore} from "@/stores/store.ts";
import ListProduct from "@/components/produit/List-product.vue";

const storeProduct = useProductStore();
</script>

<template>
  <h2>Mes produits habituels </h2>
  <list-product
      page="habituel"
      :products="storeProduct.getProducts"
      @selectedProduct="product => storeProduct.toggleProducts(product.id)"
  />
</template>

<style scoped src="../assets/style.css"></style>