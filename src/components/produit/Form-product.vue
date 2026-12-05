<script setup lang="ts">
import {reactive} from "vue";
import type {ProductInterface} from "@/types/ProductInterface.ts";

const productData = defineProps<{
  products: ProductInterface[]
}>()

const info = reactive({
  data: '',
  error: ''
})

const emitEvent = defineEmits<{
  addProduct: [input: string]
}>()

const nonumber = (input: string) => {
  const reg = new RegExp("\\d+");
  return reg.test(input);
}
const forbiddenStr = (input: string) => {
  const reg = new RegExp(/[?!$^+°()\[\]{}|*\\<>,;]/)
  return reg.test(input);
}

const emptyStr = (input: string) => {
  return input.length === 0;
}

const duplicateData = (input: string) => {
  return productData.products.some(product => product.name.toLowerCase() === input.toLowerCase())
}

const addNewProduct = (input: string) => {
  emitEvent('addProduct', input);
}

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
const changeInput = (input: string) => {
  info.error = manageError(input);
}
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

<style scoped src="./Form-product.css">

</style>