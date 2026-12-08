<script setup>
defineProps({
  title: String,
  isFavorite: Boolean,
})

const emit = defineEmits(['toggleFavorite'])
</script>

<template>
  <button type="button" v-if="isFavorite" @click="emit('toggleFavorite')">
    ❤️ Retirer des favoris
  </button>

  <button type="button" v-else @click="emit('toggleFavorite')">🤍 Ajouter aux favoris</button>
</template>

<style scoped>
button {
  border: 1px solid #e0d8c9;
  border-radius: 8px;
  background: #fffaf1;
  color: #514839;
  padding: 9px 12px;
  font: inherit;
  font-size: 14px;
  cursor: pointer;
}
button:hover { background: #f4e8d7; }
</style>
