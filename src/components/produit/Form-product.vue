<script setup lang="ts">
import {reactive} from "vue";
import type {ProductInterface} from "@/types/ProductInterface.ts";

/**
 * Props : ProductInterface
 * Gestion des produits pour verifier les doublons
 */
const productData = defineProps<{
  products: ProductInterface[]
}>()

/**
 * Gestion des erreurs saisie formulaire
 */
const info = reactive({
  data: '',
  error: ''
})

/**
 * Gestion des evenements pour la soumission du nouveau produit
 */
const emitEvent = defineEmits<{
  addProduct: [input: string]
}>()

/**
 * Name : nonumber
 * @param input : string : l'input : saisie du produit
 * Comment :
 */
const nonumber = (input: string) => {
  const reg = new RegExp("\\d+");
  return reg.test(input);
}
/**
 * Name : forbiddenStr
 * @param input : string : la saisie utilisateur
 * Comment : Verifie les caracteres interdit
 */
const forbiddenStr = (input: string) => {
  const reg = new RegExp(/[?!$^+°()\[\]{}|*\\<>,;]/)
  return reg.test(input);
}
/**
 * Name : emptyStr
 * @param input : string : la saisie utilisateur
 * Comment : verifie une chaine vide
 */
const emptyStr = (input: string) => {
  return input.length === 0;
}
/**
 * Name : duplicateData
 * @param input : string : la saisie utilisateur
 * Comment : Verifie la duplication
 */
const duplicateData = (input: string) => {
  return productData.products.some(product => product.name.toLowerCase() === input.toLowerCase())
}

/**
 * Name : addNewProduct
 * @param input : string : la saisie utilisateur
 * Comment : Ajout un produit
 */
const addNewProduct = (input: string) => {
  emitEvent('addProduct', input);
}

/**
 * Name : manageError
 * @param input : string : la saisie utilisateur
 * Comment : Gestion des erreurs sur le formulaire (input)
 */
const manageError = (input: string) => {
  if(nonumber(input)){
    return 'Pas de nombre';
  }else if(forbiddenStr(input)){
    return 'Caractère interdit';
  }else if(duplicateData(input.trim())){
    return `${input} est dupliqué`;
  } else{
    return '';
  }
}
/**
 * Name : changeInput
 * @param input : string : la saisie utilisateur
 * Comment : Verifie les changements faite par l'utilisateur
 */
const changeInput = (input: string) => {
  info.error = manageError(input);
}

/**
 * Name : submitForm
 * Comment : gestion de la soumission du formulaire
 */
const submitForm = () => {
  if(emptyStr(info.data.trim())){
    info.error = 'Aucune donnee';
  }
  else {
    info.error = manageError(info.data);
  }

  if(info.error === ''){
    addNewProduct(info.data.trim());
    info.data = '';
  }

}

</script>

<template>
  <form @submit.prevent="submitForm()">
    <div class="form-group">
      <label>
        <input
            :value="info.data"
            @input="info.data = ($event.target as HTMLInputElement).value"
            @change="changeInput(info.data)"
            type="text"
            placeholder="Name"
        />
      </label>
      <button type="submit"></button>
    </div>
    <p v-show="info.error" id="error">{{info.error}}</p>
  </form>
</template>

<style scoped src="./Form-product.css"></style>