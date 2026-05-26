<template>
  <header class="header">
    <div class="brand">
      <Coffee class="brand-icon" :size="28" />
      <span>Café d'Étoile</span>
    </div>
    
    <div class="header-actions">
      <!-- Dark/Light Mode Toggle -->
      <button 
        class="btn-icon-circle" 
        @click="toggleDarkMode" 
        aria-label="Toggle Theme"
        title="Ubah Tema"
      >
        <Sun v-if="isDark" :size="20" />
        <Moon v-else :size="20" />
      </button>

      <!-- Cart Button with Badge -->
      <button 
        class="btn-icon-circle" 
        @click="$emit('open-cart')"
        aria-label="Open Cart"
        title="Buka Keranjang"
      >
        <ShoppingBag :size="20" />
        <span v-if="cartStore.cartTotalItems > 0" class="cart-badge">
          {{ cartStore.cartTotalItems }}
        </span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Coffee, Sun, Moon, ShoppingBag } from '@lucide/vue'
import { useCartStore } from '../stores/cart'

defineEmits(['open-cart'])

const cartStore = useCartStore()
const isDark = ref(false)

const toggleDarkMode = () => {
  isDark.value = !isDark.value
  if (isDark.value) {
    document.documentElement.classList.add('dark')
    localStorage.setItem('theme', 'dark')
  } else {
    document.documentElement.classList.remove('dark')
    localStorage.setItem('theme', 'light')
  }
}

onMounted(() => {
  const savedTheme = localStorage.getItem('theme')
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  
  if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    isDark.value = true
    document.documentElement.classList.add('dark')
  } else {
    isDark.value = false
    document.documentElement.classList.remove('dark')
  }
})
</script>
