<script setup lang="ts">
import type {ProductInterface} from "@/types/ProductInterface.ts";

/**
 * Props : ProductInterface
 * Comment : Véhicule les produits au enfants ainsi que le type de page
 */
const productData = defineProps<{
  page: string
  product: ProductInterface
}>()

/**
 * Name : emitEvent
 * Comment : Gestion des evenements utilisateur
 */
const emitEvent = defineEmits<{
  selectedProduct: [product: ProductInterface]
  upProductUpdate: [product: ProductInterface]
  downProductUpdate: [product: ProductInterface]
  deleteProduct: [product: ProductInterface]
}>()

</script>

<template>
  <div class="container-product" v-if="productData.page === 'habituel'" @click="emitEvent('selectedProduct',product)">
    <a :class="{ 'commun-product': productData.product.selected }">{{ productData.product.name }}</a>
    <svg v-if="productData.product.selected" class="commun-product-to-find" width="24px" height="24px"
         viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="square"
         stroke-linejoin="miter" fill="none">
      <polyline points="4 13 9 18 20 7"/>
    </svg>
  </div>
  <div class="container-product" v-if="productData.page == 'jour' && productData.product.selected"
       @click="emitEvent('selectedProduct',product)">
    <a>{{ productData.product.name }}</a>
    <svg class="basket" width="30px" height="30px" viewBox="0 0 24 24" fill="currentColor"
         xmlns="http://www.w3.org/2000/svg">
      <path fill-rule="evenodd" clip-rule="evenodd"
            d="M14 2C14 1.44772 13.5523 1 13 1C12.4477 1 12 1.44772 12 2V8.58579L9.70711 6.29289C9.31658 5.90237 8.68342 5.90237 8.29289 6.29289C7.90237 6.68342 7.90237 7.31658 8.29289 7.70711L12.2929 11.7071C12.6834 12.0976 13.3166 12.0976 13.7071 11.7071L17.7071 7.70711C18.0976 7.31658 18.0976 6.68342 17.7071 6.29289C17.3166 5.90237 16.6834 5.90237 16.2929 6.29289L14 8.58579V2ZM1 3C1 2.44772 1.44772 2 2 2H2.47241C3.82526 2 5.01074 2.90547 5.3667 4.21065L5.78295 5.73688L7.7638 13H18.236L20.2152 5.73709C20.3604 5.20423 20.9101 4.88998 21.4429 5.03518C21.9758 5.18038 22.29 5.73006 22.1448 6.26291L20.1657 13.5258C19.9285 14.3962 19.1381 15 18.236 15H8V16C8 16.5523 8.44772 17 9 17H16.5H18C18.5523 17 19 17.4477 19 18C19 18.212 18.934 18.4086 18.8215 18.5704C18.9366 18.8578 19 19.1715 19 19.5C19 20.8807 17.8807 22 16.5 22C15.1193 22 14 20.8807 14 19.5C14 19.3288 14.0172 19.1616 14.05 19H10.95C10.9828 19.1616 11 19.3288 11 19.5C11 20.8807 9.88071 22 8.5 22C7.11929 22 6 20.8807 6 19.5C6 18.863 6.23824 18.2816 6.63048 17.8402C6.23533 17.3321 6 16.6935 6 16V14.1339L3.85342 6.26312L3.43717 4.73688C3.31852 4.30182 2.92336 4 2.47241 4H2C1.44772 4 1 3.55228 1 3ZM16 19.5C16 19.2239 16.2239 19 16.5 19C16.7761 19 17 19.2239 17 19.5C17 19.7761 16.7761 20 16.5 20C16.2239 20 16 19.7761 16 19.5ZM8 19.5C8 19.2239 8.22386 19 8.5 19C8.77614 19 9 19.2239 9 19.5C9 19.7761 8.77614 20 8.5 20C8.22386 20 8 19.7761 8 19.5Z"
            fill="currentColor"/>
    </svg>
  </div>
  <div class="container-product" v-if="productData.page == 'modifier' ">
    <a>{{ productData.product.name }}</a>
    <div class="container-navigation">
      <svg @click="emitEvent('upProductUpdate',product)" class="arrow-up" width="24px" height="24px" viewBox="0 0 24 24"
           fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 19V5"/>
        <path d="m5 12 7-7 7 7"/>
      </svg>
      <svg @click="emitEvent('downProductUpdate',product)" class="arrow-down" width="24px" height="24px"
           viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round">
        <path d="M12 5v14"/>
        <path d="m19 12-7 7-7-7"/>
      </svg>
      <svg @click="emitEvent('deleteProduct', product)" class="bin" width="24px" height="24px" viewBox="0 0 40 40">
        <g>
          <path
              d="M11.018,35.01c-0.402,0-0.736-0.314-0.759-0.717L8.879,9.946H5.75c-0.419,0-0.76-0.342-0.76-0.76c0-0.419,0.341-0.761,0.76-0.761h3.59L9.495,8.45L9.6,8.426h5.171V5.75c0-0.419,0.34-0.76,0.76-0.76h8.939c0.419,0,0.76,0.341,0.76,0.76v2.676h5.174l0.175,0.028l0.118-0.028h3.554c0.419,0,0.76,0.342,0.76,0.761c0,0.418-0.341,0.76-0.76,0.76h-3.128l-1.36,24.346c-0.023,0.402-0.356,0.718-0.759,0.718H11.018z M11.735,33.49h16.549L29.6,9.946H10.4L11.735,33.49z M16.29,8.426h7.42V6.51h-7.42V8.426z"/>
          <path
              d="M14.302,12.201c-0.249,0.012-0.435,0.102-0.57,0.252c-0.135,0.152-0.203,0.348-0.192,0.551l0.998,17.608c0.024,0.401,0.357,0.716,0.759,0.716v0.19l0.045-0.19c0.417-0.024,0.737-0.385,0.715-0.804l-0.999-17.606C15.034,12.516,14.702,12.201,14.302,12.201L14.302,12.201z"/>
          <path
              d="M25.709,12.202c-0.445,0-0.776,0.314-0.8,0.716l-1,17.606c-0.022,0.419,0.298,0.779,0.717,0.804l0.044,0.19v-0.19c0.402,0,0.735-0.314,0.757-0.716l1.001-17.608c0.011-0.203-0.058-0.398-0.192-0.551c-0.136-0.15-0.321-0.24-0.523-0.251C25.711,12.202,25.71,12.202,25.709,12.202L25.709,12.202z"/>
          <path
              d="M20,12.201c-0.419,0-0.76,0.341-0.76,0.76v17.607c0,0.419,0.341,0.76,0.76,0.76s0.76-0.341,0.76-0.76V12.961C20.76,12.542,20.419,12.201,20,12.201L20,12.201z"/>
        </g>
      </svg>
    </div>
  </div>
</template>

<style scoped>
@media (width <= 48rem) {
    .commun-product-to-find,
    .arrow-up,
    .arrow-down,
    .bin {
      width: 1.5rem; /* 24 px*/
      height: 1.5rem;
      cursor: pointer;
    }

    .basket {
      width: 1.875rem; /*30 px*/
      height: 1.875rem;
      color: rgba(0 0 0 / 100%);
      cursor: pointer;
    }

    .arrow-up,
    .arrow-down {
      color: var(--color-primary);
    }

    .bin {
      fill: rgba(255 100 100 / 100%);
    }
    .container-product {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 1.5rem;
      position: relative;

      &::after {
        content: '';
        position: absolute;
        display: inline-block;
        width: 100%;
        height: 0.0625rem;
        background-color: rgba(0 0 0 / 10%);
        bottom: -0.1875rem; /* 3px */
        margin-block: 0.1875rem;
      }
  }



  .container-navigation {
    display: flex;
    gap: 0.4rem;
  }

  a {
    color: var(--color-primary);
    min-height: 1rem;
  }

  .commun-product,
  .commun-product-to-find {
    color: var(--color-secondary);
  }

  .arrow-up,
  .arrow-down {
    color: var(--color-primary);
  }

  .bin {
    fill: rgba(255 100 100 / 100%);
  }

}


@media (width > 48rem) {
  .commun-product-to-find,
  .arrow-up,
  .arrow-down,
  .bin {
    width: 2rem; /* 32 px*/
    height: 2rem;
    cursor: pointer;
  }

  .basket {
    width: 2.375rem; /*38 px*/
    height: 2.375rem;
    color: rgba(0 0 0 / 100%);
    cursor: pointer;
  }
  .commun-product,
  .commun-product-to-find {
    color: var(--color-secondary);
  }
  .container-product {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 2rem;
    position: relative;

    &::after {
      content: '';
      position: absolute;
      display: inline-block;
      width: 100%;
      height: 0.0625rem;
      background-color: rgba(0 0 0 / 60%);
      bottom: -0.1875rem; /* 3px */
      margin-block: 0.1875rem;
    }
    a {
      font-size: 1.2rem;
    }
  }

  .bin {
    fill: rgba(255 100 100 / 100%);
  }
}
</style>