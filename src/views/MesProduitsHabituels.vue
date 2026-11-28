<script setup lang="ts">
import { useProductStore } from "@/stores/store"
import Product from "@/components/produit/Product.vue";

const store = useProductStore()
</script>

<template>
  <h2>Mes produits habituels</h2>
  <ul>
    <li v-for="product in store.productsStore" :key="product.id" >
      <Product>
        <a class="commun-product">{{ product.name }}</a>
        <svg class="commun-product-to-find" width="24px" height="24px" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" fill="none" color="#000000">
          <polyline points="4 13 9 18 20 7"/>
        </svg>
      </Product>
      <hr />
    </li>
  </ul>

</template>

<style scoped>
@media (width <= 768px) {
  h2 {
    margin-block: 1rem;
    margin-inline: 0.8rem;
    font-size: 1.2rem;
    color: white;
  }

  ul {
    margin-inline: 0.8rem;

    li {
      margin-block: 0.65rem;
    }
  }
}

hr{
  margin-block: 0.2rem;
  color: rgba(255 255 255 / 15%);
}
</style>