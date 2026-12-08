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
