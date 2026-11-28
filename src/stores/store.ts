import modelProduit from "@/data/data.json";
import type {ProductInterface} from "@/types/ProductInterface.ts";
import { defineStore } from 'pinia'

export const useProductStore = defineStore("productsStore", {

    state: () => ({
        productsStore: modelProduit.map(p => ({...p, selected: false})) as ProductInterface[]
    }),
    actions: {
        toggleProducts(id: number) {
            const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
            if (findProduct) {
                findProduct.selected = !findProduct.selected;
            }
        },
        upProduct(id: number): void {},
        downProduct(id: number) {}
    },
    getters: {
        getProducts: (state): ProductInterface[] => {
            return state.productsStore;
        },
        counterSelected:(state): number => {
            return state.productsStore.filter(p => p.selected).length;
        }

    }
})


