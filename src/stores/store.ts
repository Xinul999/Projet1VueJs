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


