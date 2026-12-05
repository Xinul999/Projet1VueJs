<script setup lang="ts">
import Product from "@/components/produit/Product.vue";
import type {ProductInterface} from "@/types/ProductInterface.ts";

const productData = defineProps<{
  page: string
  products: ProductInterface[]
}>()

const emitEvent = defineEmits<{
  selectedProduct: [product: ProductInterface]
  upProductUpdate: [product: ProductInterface]
  downProductUpdate: [product: ProductInterface]
  deleteProduct: [product: ProductInterface]
}>()

</script>

<template>
  <ul>
    <li v-for="product in products" :key="product.id" >
      <Product
          :page="productData.page"
          :product="product"
          @selectedProduct="emitEvent('selectedProduct',$event)"
          @upProductUpdate="emitEvent('upProductUpdate',$event)"
          @downProductUpdate="emitEvent('downProductUpdate',$event)"
          @deleteProduct="emitEvent('deleteProduct',$event)"
      />
    </li>
  </ul>
</template>

<style scoped>

</style>