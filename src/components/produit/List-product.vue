<script setup lang="ts">
import {useProductStore} from "@/stores/store.ts";
import Product from "@/components/produit/Product.vue";

const data = defineProps({
  type: String
})

const store = useProductStore();


</script>

<template>
  <ul>
    <li v-for="product in store.getProducts" :key="product.id" >
      <Product :type="data.type" :product="product" />
    </li>
  </ul>
</template>

<style scoped>

</style>