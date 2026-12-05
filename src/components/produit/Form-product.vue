<script setup lang="ts">
import {reactive} from "vue";
import {useProductStore} from "@/stores/store.ts";

const store = useProductStore();
const product = reactive({
  data: '',
  error: ''
});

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
  return store.duplicateData(input);
}

const addNewProduct = (input: string) => {
  store.addProduct(input);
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
  product.error = manageError(input);
  console.log("ChangeInput");
}
const submitForm = async () => {
  if(emptyStr(product.data.trim())){
    product.error = 'Aucune donnee';
  }
  else {
    product.error = manageError(product.data);
  }

  if(product.error === ''){
    addNewProduct(product.data.trim());
  }

  console.debug(`Submit data : ${product.error}`);

}

</script>

<template>
  <form @submit.prevent="submitForm()">
    <div class="form-group">
      <label>
        <input
            :value="product.data"
            @input="product.data = ($event.target as HTMLInputElement).value"
            @change="changeInput(product.data)"
            type="text"
            placeholder="Name"
        />
      </label>
      <button type="submit"></button>
    </div>
    <p v-show="product.error" id="error">{{product.error}}</p>
  </form>
</template>

<style scoped src="./Form-product.css">

</style>