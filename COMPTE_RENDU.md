**Compte rendu**

1. <u>Arborescence des fichiers modifiés</u>

   +--- App.vue<br>
   +--- assets<br>
   |&nbsp;&nbsp;&nbsp;+--- root.css<br>
   |&nbsp;&nbsp;&nbsp;+--- style.css<br>
   +--- components<br>
   |&nbsp;&nbsp;&nbsp;+--- header<br>
   |&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;+--- header.css<br>
   |&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;+--- Header.vue<br>
   |&nbsp;&nbsp;&nbsp;+--- produit<br>
   |&nbsp;&nbsp;&nbsp;|   +--- Form-product.css<br>
   |&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;+--- Form-product.vue<br>
   |&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;+--- List-product.vue<br>
   |&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;+--- Product.vue<br>
   +--- data<br>
   |&nbsp;&nbsp;&nbsp;+--- data.json<br>
   +--- main.ts<br>
   +--- router<br>
   |&nbsp;&nbsp;&nbsp;+--- router.ts<br>
   +--- stores<br>
   |&nbsp;&nbsp;&nbsp;+--- store.ts<br>
   +--- types<br>
   |&nbsp;&nbsp;&nbsp;+--- ProductInterface.ts<br>
   +--- views<br>
   |&nbsp;&nbsp;&nbsp;+--- MaListeDuJour.vue<br>
   |&nbsp;&nbsp;&nbsp;+--- MesProduitsHabituels.vue<br>
   |&nbsp;&nbsp;&nbsp;+--- ModifierMesProduitsHabituels.vue<br>

2. <u>Listes des composants</u>

   # `App.vue`

   ```vue
   <script setup lang="ts">
   import Header from "@/components/header/Header.vue";
   </script>
   
   <template>
     <!-- Composant Header -->
     <Header />
     <main>
       <!-- Rendu des composants (MaListeDujour, MesProduitsHabituels et ModifierMesProduitsHabituels -->
       <RouterView />
     </main>
   </template>
   ```

   `assets\root.css`

   ```vue
   :root{
       --color-bg: #FFFFFF;
       --color-primary: #000000;
       --color-secondary: #3A6B11;
       --selected: #87e64b;
   }
   ```

   `assets\style.css`

   ```vue
   *{
       box-sizing: border-box;
       padding: 0;
       margin: 0;
       font-family: system-ui, "Segoe UI", Roboto;
   }
   body{
       background-color: var(--color-bg);
       padding: 0.5rem;
   }
   main{
       padding: 0.5rem;
   }
   ul{
       margin: 0;
       padding: 0;
       list-style: none;
   }
   a{
       cursor: pointer;
   }
   hr{
       margin-block: 0.2rem;
       color: rgba(255 255 255 / 15%);
   }
   h2 {
       text-align: center;
       margin-block-end: 1rem;
       font-size: 1.2rem;
       color: var(--color-primary);
   }
   @media (width > 48rem) {
       h2 {
           font-size: 1.4rem;
           margin-block-end: 0.6rem;
       }
   
   }
   
   ```

   `header\header.css`

   ```vue
   header {
       color: white;
       background-color: var(--color-secondary);
       border-top-left-radius: 0.5rem;
       border-top-right-radius: 0.5rem;
   
       h1 {
           display: flex;
           align-items: center;
           font-size: 1.5rem;
           gap: 1rem;
           padding-block: 0.8rem;
           margin-inline: 0.8rem;
   
           svg {
               width: 1.7rem;
               height: 1.7rem;
           }
       }
   
       nav {
           ul {
               display: flex;
               justify-content: space-between;
               margin-inline: 0.8rem;
   
               li {
                   padding: 0.65rem;
               }
   
               li:has(.router-link-active),
               li:has(.router-link-exact-active) {
                   background-color: var(--color-bg);
                   border-top-left-radius: 0.5rem;
                   border-top-right-radius: 0.5rem;
   
                   a {
                       color: var(--color-secondary);
                   }
               }
   
               a {
                   text-decoration: none;
                   font-size: 1rem;
                   color: var(--color-bg);
               }
   
               .desktop-hidden {
                   display: none;
               }
           }
       }
   
   }
   
   @media (width > 48rem) {
       header {
           color: white;
           background-color: var(--color-secondary);
   
           h1 {
               font-size: 1.8rem;
               svg {
                   width: 2.2rem;
                   height: 2.2rem;
               }
           }
   
           nav {
               padding-block-end: 0.8rem;
   
                   li:has(.router-link-active),
                   li:has(.router-link-exact-active) {
                       background-color: var(--color-bg);
                       border-radius: 0.5rem;
                   }
   
                   a {
                       span {
                           font-size: 1.2rem;
                       }
   
                   }
                   /* Poids plus faire pour écraser la règle précédente */
                   &.mobile-hidden {
                       display: none;
                   }
               }
           }
   }
   
   
   
   
   ```

   `header\Header.vue`

   ```vue
   <script setup lang="ts"></script>
   <template>
     <header>
       <h1>
         <svg width="20px" height="20px" viewBox="0 0 24 24" fill="currentColor">
           <path fill-rule="evenodd" clip-rule="evenodd" d="M12 4C10.4508 4 9.0799 5.00309 8.61115 6.47966L7.81104 9H8.49995H15.5H16.1889L15.3888 6.47966C14.92 5.00309 13.5491 4 12 4ZM18.2872 9L17.295 5.8745C16.5626 3.56734 14.4206 2 12 2C9.57933 2 7.43733 3.56734 6.7049 5.8745L5.71268 9H3.34789C2.00585 9 1.04464 10.2956 1.43384 11.58L2.55808 15.29L3.94596 19.87C4.32928 21.135 5.49529 22 6.81704 22H9.99995H14H17.1829C18.5046 22 19.6706 21.135 20.0539 19.87L21.4418 15.29L22.5661 11.58C22.9553 10.2956 21.9941 9 20.652 9H18.2872ZM6.4444 11H3.34789L4.25698 14H8.03615L7.62706 11H6.4444ZM9.64557 11L10.0547 14H13.9452L14.3543 11H9.64557ZM16.3728 11L15.9638 14H19.7429L20.652 11H17.5555H16.3728ZM19.1369 16H15.691L15.1456 20H17.1829C17.6235 20 18.0121 19.7117 18.1399 19.29L19.1369 16ZM13.1271 20L13.6725 16H10.3274L10.8728 20H13.1271ZM8.85434 20L8.30888 16H4.86304L5.86001 19.29C5.98778 19.7117 6.37646 20 6.81704 20H8.85434Z" fill="currentColor"/>
         </svg>
         Ma liste du marché
       </h1>
       <nav>
         <ul>
           <li>
             <RouterLink to="/">
               <span class="desktop-hidden">Mes produits habituels</span>
               <span class="mobile-hidden">Habituels</span>
             </RouterLink>
           </li>
           <li>
             <RouterLink to="/ma-liste-du-jour">
               <span class="desktop-hidden">Ma liste du jour</span>
               <span class="mobile-hidden">Du jour</span>
             </RouterLink>
           </li>
           <li>
             <RouterLink to="/modifier-mes-produits-habituels">
               <span class="desktop-hidden">Modifier mes produits habituels</span>
               <span class="mobile-hidden">Modifier</span>
             </RouterLink>
           </li>
         </ul>
       </nav>
     </header>
   </template>
   <style scoped src="./header.css"></style>
   ```

   `produit/Form-product.css`

   ```vue
   form {
       --size-min: 1.8rem;
       --size-container: 12rem;
   
       .form-group {
           display: flex;
           justify-content: space-between;
           gap: 1rem;
           margin-block-end: 0.8rem;
   
           button {
               display: flex;
               align-items: center;
               justify-content: center;
               width: 3rem;
               min-height: var(--size-min);
               appearance: none;
               border: none;
               border-radius: 0.4rem;
               background-color: var(--color-secondary);
               cursor: pointer;
   
               &:before, &:after {
                   display: block;
                   content: "";
                   width: 0.8rem;
                   height: 2px;
                   background-color: white;
               }
   
               &:before {
                   transform: translate(50%, -50%);
               }
   
               &:after {
                   rotate: -90deg;
                   transform-origin: 0 0;
                   transform: translate(-50%, -50%);
               }
           }
   
           input {
               background-color: var(--color-bg);
               color: rgba(0 0 0 / 80%);
               padding-inline: 0.5rem;
               border-radius: 0.4rem;
               min-height: var(--size-min);
               max-width: var(--size-container);
               font-size: 1rem;
           }
       }
   
       #error {
           --color-error: red;
           color: var(--color-error);
           font-size: 0.85rem;
   
       }
   
   }
   
   @media (width > 48rem) {
       form {
           --size-min: 2.2rem;
           --size-container: 16rem;
   
           .form-group {
   
               button {
                   width: 4rem;
                   min-height: var(--size-min);
   
               }
   
               input {
                   min-height: var(--size-min);
                   max-width: var(--size-container);
                   font-size: 1.2rem;
               }
           }
   
           #error {
               font-size: 1rem;
           }
   
       }
   }
   ```

   `produit/Form-product.vue`

   ```vue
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
   ```

   `produit/List-product.vue`

   ```vue
   <script setup lang="ts">
   import Product from "@/components/produit/Product.vue";
   import type {ProductInterface} from "@/types/ProductInterface.ts";
   
   /**
    * Props : ProductInterface
    * Gestion des produits pour verifier les doublons
    * Comment : Passer le produit au composant produit
    */
   const productData = defineProps<{
     page: string
     products: ProductInterface[]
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
   <style scoped></style>
   ```

   `produit/Product.vue`

   ```vue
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
   ```

   `data/data.json`

   ```vue
   [
     { "id": 1, "name": "Pain" },
     { "id": 2, "name": "Beurre" },
     { "id": 3, "name": "Yaourts" },
     { "id": 4, "name": "Oeufs" },
     { "id": 5, "name": "Pommes de terre" },
     { "id": 6, "name": "Carottes" },
     { "id": 7, "name": "Salade" }
   ]
   ```

   `router/router.ts`

   ```vue
   import {createRouter, createWebHistory} from 'vue-router'
   import MesProduitsHabituels from '../views/MesProduitsHabituels.vue'
   import MaListeDuJour from '../views/MaListeDuJour.vue'
   import ModifierMesProduitsHabituels from '../views/ModifierMesProduitsHabituels.vue'
   
   /**
    * Name : route
    * Comment : Routeur pour la gestion des pages
    */
   const routes = [
       {
           path: '/',
           name: 'mes-produits-habituels',
           component: MesProduitsHabituels
       },
       {
           path: '/ma-liste-du-jour',
           name: 'ma-liste-du-jour',
           component: MaListeDuJour
       },
       {
           path: '/modifier-mes-produits-habituels',
           name: 'modifier-mes-produits-habituels',
           component: ModifierMesProduitsHabituels
       }
   ]
   
   /**
    * Name : createRouter
    * Comment : fonction pour utiliser le routeur avec ses routes
    */
   export default createRouter({
       history: createWebHistory(),
       routes
   });
   ```

   `stores/store.ts`

   ```vue
   import modelProduct from "@/data/data.json";
   import type {ProductInterface} from "@/types/ProductInterface.ts";
   import { defineStore } from 'pinia'
   
   export const useProductStore = defineStore("productsStore", {
       /**
        * Name : state
        * Comment : Initialise les produits pour l'applications
        */
       state: () => ({
           productsStore: modelProduct.map(p => ({...p, selected: false})) as ProductInterface[]
       }),
       actions: {
           /**
            * Name : toggleProducts
            * @param id : number : id du produit
            * Comment : Permet de selectionner / deselectionner un produit
            */
           toggleProducts(id: number) {
               const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
               if (findProduct) {
                   findProduct.selected = !findProduct.selected;
               }
           },
           /**
            * Name : upProduct
            * @param id : number : id du produit
            * Comment : Permet de faire monter un produit
            */
           upProduct(id: number): void {
               const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
               if (findProduct) {
                   const index = this.productsStore.indexOf(findProduct);
                   if (index > 0) {
                       this.productsStore.splice(index, 1);
                       this.productsStore.splice(index - 1, 0, findProduct);
                   }
               }
           },
           /**
            * Name : downProduct
            * @param id : number : id du produit
            * Comment : Permet de faire descendre un produit
            */
           downProduct(id: number) {
               const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
               if (findProduct) {
                   const index = this.productsStore.indexOf(findProduct);
                   if (index < this.productsStore.length - 1) {
                       /* supprime le produit pour le repositionner */
                       this.productsStore.splice(index, 1);
                       /* deplace le produit au dessus */
                       this.productsStore.splice(index + 1, 0, findProduct);
                   }
               }
           },
           /**
            * Name : deleteProduct
            * @param id : number : id du produit
            * Comment : Permet de supprimer un produit
            */
           deleteProduct(id: number): void {
               const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
               if (findProduct) {
                   const index = this.productsStore.indexOf(findProduct);
                   this.productsStore.splice(index, 1);
               }
           },
           /**
            * Name : addProduct
            * @param strData : string : Le nom du produit
            * Comment : Permet d'ajouter un produit
            */
           addProduct(strData: string): void {
               let idMax = this.productsStore.reduce((acc, currentProduct) => Math.max(acc, currentProduct.id), 0);
               this.productsStore.push({
                   id: idMax + 1,
                   name: strData,
                   selected: false
               });
           }
       },
       getters: {
           /**
            * Name : getProducts
            * @param state : productsStore : ProductInterface [] : tableau de produit
            * return : Une liste de produit
            * Comment : Permet de recuperer tous les produits
            */
           getProducts: (state): ProductInterface[] => {
               return state.productsStore;
           },
           /**
            * Name : counterSelected
            * @param state : productsStore : ProductInterface [] : tableau de produit
            * return le nombre de produit selectionnes
            * Comment : Permet de compter les produits selectionnes
            */
           counterSelected:(state): number => {
               return state.productsStore.filter(p => p.selected).length;
           }
       }
   })
   ```

   `types/ProductInterface.ts`

   ```vue
   /**
    * Name : ProductInterface
    * Comment: La structure d'un produit
    */
   export interface ProductInterface {
       id: number
       name: string
       selected: boolean
   }
   ```

   `views/MaListeDuJour.vue`

   ```vue
   <script setup lang="ts">
   import {useProductStore} from "@/stores/store.ts";
   import ListProduct from "@/components/produit/List-product.vue";
   
   /* Pour avoir acces aux produits permet de partager les produits dans l'application */
   const storeProduct = useProductStore()
   
   </script>
   
   <template>
     <h2>Ma liste du jour - {{storeProduct.counterSelected}} à acheter</h2>
     <list-product
         page="jour"
         :products="storeProduct.getProducts"
         @selectedProduct="product => storeProduct.toggleProducts(product.id)"
     />
   
   </template>
   
   <style scoped src="../assets/style.css"></style>
   ```

   `views/MesProduitsHabituels.vue`

   ```vue
   <script setup lang="ts">
   import { useProductStore} from "@/stores/store.ts";
   import ListProduct from "@/components/produit/List-product.vue";
   /* Pour avoir acces aux produits permet de partager les produits dans l'application */
   const storeProduct = useProductStore();
   </script>
   
   <template>
     <h2>Mes produits habituels </h2>
     <list-product
         page="habituel"
         :products="storeProduct.getProducts"
         @selectedProduct="product => storeProduct.toggleProducts(product.id)"
     />
   </template>
   
   <style scoped src="../assets/style.css"></style>
   ```

   `views/ModifierMesProduitsHabituels.vue`

   ```vue
   <script setup lang="ts">
   import FormProduct from "@/components/produit/Form-product.vue";
   import ListProduct from "@/components/produit/List-product.vue";
   import {useProductStore} from "@/stores/store.ts";
   /* Pour avoir acces aux produits permet de partager les produits dans l'application */
   const storeProduct = useProductStore()
   </script>
   <template>
     <h2>Modifier mes produits habituels</h2>
     <FormProduct
         :products="storeProduct.getProducts"
         @addProduct="input => storeProduct.addProduct(input)"
     />
     <list-product
         page="modifier"
         :products="storeProduct.getProducts"
         @upProductUpdate="product => storeProduct.upProduct(product.id)"
         @downProductUpdate="product => storeProduct.downProduct(product.id)"
         @deleteProduct="product => storeProduct.deleteProduct(product.id)"
     />
   </template>
   <style scoped src="../assets/style.css"></style>
   ```

   `main.ts`

   ```vue
   import { createApp } from 'vue'
   import { createPinia } from 'pinia'
   import App from './App.vue'
   import router from './router/router.ts'
   import './assets/root.css'
   import './assets/style.css'
   
   /**
    * Ajout de la lib piana et du routeur
    */
   createApp(App)
       .use(createPinia())
       .use(router)
       .mount('#app')
   ```

   