<script setup lang="ts">
import {useProductStore} from "@/stores/store"
import type {ProductInterface} from "@/types/ProductInterface.ts";
import Product from "@/components/produit/Product.vue";


const store = useProductStore()

const actionProduct = (product: ProductInterface) => {
  store.toggleProducts(product.id);
}
</script>

<template>
  <h2>Mes produits habituels </h2>
  <ul>
    <li v-for="product in store.productsStore" :key="product.id">
      <Product v-if="product.selected" :product="product" @click="actionProduct(product)">
        <a class="commun-product">{{ product.name }}</a>
        <svg class="commun-product-to-find" width="24px" height="24px" viewBox="0 0 24 24" stroke="currentColor"
             stroke-width="2" stroke-linecap="square" stroke-linejoin="miter" fill="none" color="#000000">
          <polyline points="4 13 9 18 20 7"/>
        </svg>
      </Product>
      <Product v-else @click="actionProduct(product)">
        <a>{{ product.name }}</a>
      </Product>
      <!-- TODO think about empty list -->
      <hr/>
    </li>
  </ul>

</template>

<style scoped>
@media (width <= 48rem) {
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

@media (width > 48rem) {
  h2 {
    font-size: 1.4rem;
    color: white;
    margin-block: 0.8rem;
  }

  ul {

    li {
        margin-block: 0.85rem;
      a {
        font-size: 1.2rem;
      }
    }
  }

}

</style>