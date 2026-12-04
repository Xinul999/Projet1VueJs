import type {ProductInterface} from "@/types/ProductInterface.ts";

export class Product implements ProductInterface {
    id: number;
    name: string;
    selected: boolean;

    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
        this.selected = false;
    }
}