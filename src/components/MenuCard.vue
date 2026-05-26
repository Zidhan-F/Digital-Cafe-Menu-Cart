<template>
  <div class="menu-card">
    <!-- Image & Badge -->
    <div class="menu-image-container">
      <div v-if="item.badge" class="menu-badge">{{ item.badge }}</div>
      <img :src="item.image" :alt="item.name" class="menu-image" loading="lazy" />
    </div>

    <!-- Details -->
    <div class="menu-info">
      <div class="menu-title-row">
        <h3 class="menu-item-title">{{ item.name }}</h3>
        <span class="menu-item-price">{{ formatPrice(item.price) }}</span>
      </div>
      <p class="menu-item-description">{{ item.description }}</p>

      <!-- Footer action -->
      <div class="menu-card-footer">
        <div class="rating-badge">
          <Star class="rating-star" :size="16" />
          <span>{{ item.rating }}</span>
        </div>
        
        <button class="btn-add" @click="cartStore.addToCart(item)">
          <Plus :size="16" />
          <span>Tambah</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Star, Plus } from '@lucide/vue'
import { useCartStore } from '../stores/cart'

defineProps({
  item: {
    type: Object,
    required: true
  }
})

const cartStore = useCartStore()

const formatPrice = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
</script>
