import { reactive } from "vue";
import modelProduit from "@/data/data.json";
import type { Produit } from "@/types/produit";

const mapProduit: Produit[] = modelProduit.map(p  => ({...p, selectionne: false}));
export const store = reactive({
    produits: mapProduit,

    toogleSelection(id: number): void {
        const findProduit : Produit|undefined = this.produits.find(p => p.id === id);
        if(findProduit) {
            findProduit.selectionne = !findProduit.selectionne
        }
    },

    MonterProduit(id: number): void {},
    DecendreProduit(id: number): void {}

});
