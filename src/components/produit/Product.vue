<script setup lang="ts">
import type {ProductInterface} from "@/types/ProductInterface.ts";
import FlecheHaut from "@/components/icone/FlecheHaut.vue";
import FlecheBas from "@/components/icone/FlecheBas.vue";
import Poubelle from "@/components/icone/Poubelle.vue";
import Verification from "@/components/icone/Verification.vue";
import Panier from "@/components/icone/Panier.vue";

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
  <button title="Selectionner article {{productData.name}}" class="container-product reset-button" v-if="productData.page === 'habituel'" @click="emitEvent('selectedProduct',product)">
    <a :class="{ 'commun-product': productData.product.selected }">{{ productData.product.name }}</a>
    <span v-if="productData.product.selected" class="commun-product-to-find">
      <Verification />
    </span>
  </button>
  <button title="Mettre dans le panier" class="container-product reset-button" v-if="productData.page == 'jour' && productData.product.selected"
       @click="emitEvent('selectedProduct',product)">
    <a>{{ productData.product.name }}</a>
    <span class="basket reset-button">
      <Panier />
    </span>
  </button>
  <div class="container-product" v-if="productData.page == 'modifier' ">
    <a>{{ productData.product.name }}</a>
    <div class="container-navigation">
      <button title="Monter l'article" @click="emitEvent('upProductUpdate',product)" class="arrow-up reset-button">
        <FlecheHaut />
      </button>
      <button title="Descendre l'article" @click="emitEvent('downProductUpdate',product)" class="arrow-down reset-button">
        <FlecheBas />
      </button>
      <button title="Suppression de l'article" @click="emitEvent('deleteProduct', product)" class="bin reset-button">
        <Poubelle />
      </button>
    </div>
  </div>
</template>

<style scoped>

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
  width: 100%;

  &::after {
    content: '';
    position: absolute;
    display: inline-block;
    width: 100%;
    height: 0.0625rem;
    background-color: rgba(0 0 0 / 20%);
    bottom: -0.1875rem; /* 3px */
    margin-block: 0.1875rem;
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
  }

  .basket {
    width: 2.375rem; /*38 px*/
    height: 2.375rem;
  }

  .container-product {
    min-height: 2rem;

    &::after {
      background-color: rgba(0 0 0 / 60%);
    }

    a {
      font-size: 1.2rem;
    }
  }

}
</style>