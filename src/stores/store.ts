import modelProduit from "@/data/data.json";
import type { Product } from "@/types/product";
import { defineStore } from 'pinia'
import {reactive} from "vue";

export const useProductStore = defineStore("productsStore", {

    state: () => ({
        productsStore: modelProduit.map(p => ({...p, selected: false})) as Product[]
    }),
    actions: {
        toggleProducts(id: number) {
            const findProduct: Product|undefined = this.productsStore.find(p => p.id === id);
            if (findProduct) {
                findProduct.selected = !findProduct.selected;
            }
        },
        upProduct(id: number): void {},
        downProduct(id: number) {}
    },
    getters: {
        getProducts: (state): Product[] => {
            return state.productsStore;
        }
    }
})


