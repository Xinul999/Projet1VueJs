import modelProduit from "@/data/data.json";
import type {ProductInterface} from "@/types/ProductInterface.ts";
import { defineStore } from 'pinia'
import type {Product} from "@/class/Product.ts";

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
        downProduct(id: number) {
            const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
            if (findProduct) {
                const index = this.productsStore.indexOf(findProduct);
                if (index < this.productsStore.length - 1) {
                    this.productsStore.splice(index, 1);
                    this.productsStore.splice(index + 1, 0, findProduct);
                }
            }
        },
        deleteProduct(id: number): void {
            const findProduct: ProductInterface|undefined = this.productsStore.find(p => p.id === id);
            if (findProduct) {
                const index = this.productsStore.indexOf(findProduct);
                this.productsStore.splice(index, 1);
            }
        },
        duplicateData(strData: string): boolean {
            return this.productsStore.some(p => {
                if(p.name.toLowerCase() === strData.toLowerCase()){
                    return true;
                }
            });
        }
    },
    getters: {
        getProducts: (state): ProductInterface[] => {
            return state.productsStore;
        },
        counterSelected:(state): number => {
            return state.productsStore.filter(p => p.selected).length;
        },
        getSelected: (state): ProductInterface[] => {
            return state.productsStore.filter(p => p.selected);
        }
    }
})


