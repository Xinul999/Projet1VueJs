<script setup lang="ts">
import { useProductStore } from "@/stores/store"
import Product from "@/components/produit/Product.vue";

const store = useProductStore()
</script>

<template>
  <h1>Liste habituel</h1>
  <ul>
    <li v-for="product in store.productsStore" :key="product.id" >
      <!--Product :text="product.name" /-->
      <Product>
        <a>{{ product.name }}</a>
      </Product>
    </li>
  </ul>

</template>