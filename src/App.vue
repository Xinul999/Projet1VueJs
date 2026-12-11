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
