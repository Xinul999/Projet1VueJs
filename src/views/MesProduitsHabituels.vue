<script setup lang="ts">
import { store } from "@/stores/store"


</script>

<template>
  <h1>Liste habituel</h1>
  <ul>
    <li v-for="produit in store.produits" :key="produit.id" >
      <!--produit-info -->
    </li>
  </ul>

</template>

<style scoped>


</style>