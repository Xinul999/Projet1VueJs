<script setup lang="ts">
import {reactive, ref} from "vue";

const product = reactive({
  data: ''
});
const texterror = ref([]);

const nonumber = (input: string) => {
  const reg = new RegExp("\d+");
  return reg.test(input);
}
const submitForm = async () => {
  if(nonumber(product.data)){

  }
}
</script>

<template>
  <form @submit.prevent="submitForm()">
    <div class="form-group">
      <label>
        <input :value="product.data" @input="product.data = ($event.target as HTMLInputElement).value" type="text" placeholder="Name" />
      </label>
      <button type="submit"></button>
    </div>
    <p class="error"></p>
  </form>
</template>

<style scoped src="./Form-product.css">

</style>