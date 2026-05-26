<template>
  <div class="app-container">
    <!-- Navbar / Header -->
    <Header @open-cart="isCartOpen = true" />

    <!-- Main Content -->
    <main class="main-content">
      <!-- Elegant Hero Banner -->
      <section class="hero">
        <h1 class="hero-title">Café d'Étoile</h1>
        <p class="hero-subtitle">
          Nikmati perpaduan biji kopi arabika pilihan, teh aromatik, dan hidangan manis mewah langsung dari meja Anda.
        </p>
        
        <!-- Search Field -->
        <div class="search-wrapper">
          <Search class="search-icon" :size="18" />
          <input 
            type="text" 
            class="search-input" 
            placeholder="Cari kopi, pastry, atau pasta..." 
            v-model="searchQuery"
            @input="updateSearch"
          />
        </div>
      </section>

      <!-- Category Filter Tabs -->
      <section class="categories-container">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          class="category-chip"
          :class="{ active: cartStore.activeCategory === cat.id }"
          @click="selectCategory(cat.id)"
        >
          <component :is="cat.icon" :size="16" />
          <span>{{ cat.name }}</span>
        </button>
      </section>

      <!-- Menu Items Display Grid -->
      <section>
        <div v-if="cartStore.filteredMenuItems.length === 0" style="text-align: center; padding: 4rem 1rem; color: var(--text-secondary);">
          <Coffee :size="48" style="opacity: 0.4; margin-bottom: 1rem; display: inline-block;" />
          <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 0.5rem;">Menu Tidak Ditemukan</h3>
          <p>Coba gunakan kata kunci pencarian lain atau pilih kategori berbeda.</p>
        </div>

        <div v-else class="menu-grid">
          <MenuCard 
            v-for="item in cartStore.filteredMenuItems" 
            :key="item.id" 
            :item="item" 
          />
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
      <p>&copy; 2026 Café d'Étoile. Dibuat dengan cinta & Vue.js.</p>
      <p style="font-size: 0.78rem; opacity: 0.7;">Semua hak cipta dilindungi. Layanan meja digital eksklusif.</p>
    </footer>

    <!-- Cart Side Drawer -->
    <CartDrawer 
      :is-open="isCartOpen" 
      @close="isCartOpen = false" 
      @checkout="openCheckout" 
    />

    <!-- Checkout Modal -->
    <CheckoutModal 
      :is-open="isCheckoutOpen" 
      @close="isCheckoutOpen = false" 
      @success="handleCheckoutSuccess" 
    />

    <!-- Toast Notification (Floating Alert) -->
    <div class="toast" :class="{ active: cartStore.showToast }">
      <CheckCircle2 class="toast-icon" :size="20" />
      <span>{{ cartStore.toastMessage }}</span>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { 
  Search, 
  Coffee, 
  Leaf, 
  Croissant, 
  IceCream, 
  Utensils, 
  LayoutGrid, 
  CheckCircle2 
} from '@lucide/vue'
import { useCartStore } from './stores/cart'
import Header from './components/Header.vue'
import MenuCard from './components/MenuCard.vue'
import CartDrawer from './components/CartDrawer.vue'
import CheckoutModal from './components/CheckoutModal.vue'

const cartStore = useCartStore()
const isCartOpen = ref(false)
const isCheckoutOpen = ref(false)
const searchQuery = ref('')

const categories = [
  { id: 'all', name: 'Semua', icon: LayoutGrid },
  { id: 'coffee', name: 'Kopi', icon: Coffee },
  { id: 'tea', name: 'Teh', icon: Leaf },
  { id: 'pastries', name: 'Pastry', icon: Croissant },
  { id: 'dessert', name: 'Dessert', icon: IceCream },
  { id: 'mains', name: 'Makanan', icon: Utensils }
]

const selectCategory = (categoryId) => {
  cartStore.setCategory(categoryId)
}

const updateSearch = () => {
  cartStore.setSearchQuery(searchQuery.value)
}

const openCheckout = () => {
  isCartOpen.value = false
  isCheckoutOpen.value = true
}

const handleCheckoutSuccess = () => {
  isCheckoutOpen.value = false
  cartStore.triggerToast('Pesanan berhasil! Silakan tunggu di meja Anda.')
}
</script>
