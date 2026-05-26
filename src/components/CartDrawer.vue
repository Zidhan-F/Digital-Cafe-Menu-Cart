<template>
  <!-- Backdrop Overlay -->
  <div 
    class="drawer-overlay" 
    :class="{ active: isOpen }" 
    @click.self="$emit('close')"
  >
    <!-- Slide-in Drawer -->
    <div class="cart-drawer">
      <!-- Header -->
      <div class="drawer-header">
        <h2 class="drawer-title">
          <ShoppingBag :size="24" />
          <span>Keranjang Belanja</span>
        </h2>
        <button class="drawer-close" @click="$emit('close')" aria-label="Close">
          <X :size="24" />
        </button>
      </div>

      <!-- Content -->
      <div class="drawer-content">
        <!-- Empty Cart State -->
        <div v-if="cartStore.cart.length === 0" class="empty-cart-view">
          <ShoppingBag :size="64" class="empty-cart-icon" />
          <h3>Keranjang Anda Kosong</h3>
          <p>Silakan pilih minuman dan makanan lezat kami dari menu.</p>
        </div>

        <!-- Cart Items List -->
        <div v-else class="cart-items-list">
          <div 
            v-for="item in cartStore.cart" 
            :key="item.id" 
            class="cart-item"
          >
            <img :src="item.image" :alt="item.name" class="cart-item-image" />
            
            <div class="cart-item-details">
              <span class="cart-item-title">{{ item.name }}</span>
              <span class="cart-item-price">{{ formatPrice(item.price) }}</span>
              
              <div class="cart-item-actions">
                <!-- Quantity Controller -->
                <div class="quantity-controller">
                  <button 
                    class="btn-qty" 
                    @click="cartStore.updateQuantity(item.id, item.quantity - 1)"
                    aria-label="Decrease quantity"
                  >
                    <Minus :size="14" />
                  </button>
                  <span class="qty-val">{{ item.quantity }}</span>
                  <button 
                    class="btn-qty" 
                    @click="cartStore.updateQuantity(item.id, item.quantity + 1)"
                    aria-label="Increase quantity"
                  >
                    <Plus :size="14" />
                  </button>
                </div>

                <!-- Remove Button -->
                <button 
                  class="btn-remove-item" 
                  @click="cartStore.removeFromCart(item.id)"
                  aria-label="Remove item"
                  title="Hapus item"
                >
                  <Trash2 :size="16" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer (Visible only when cart has items) -->
      <div v-if="cartStore.cart.length > 0" class="drawer-footer">
        <div class="summary-row">
          <span>Subtotal</span>
          <span>{{ formatPrice(cartStore.cartSubtotal) }}</span>
        </div>
        <div class="summary-row">
          <span>Pajak (10%)</span>
          <span>{{ formatPrice(cartStore.cartTax) }}</span>
        </div>
        <div class="summary-row total">
          <span>Total Bayar</span>
          <span>{{ formatPrice(cartStore.cartTotal) }}</span>
        </div>

        <button class="btn-checkout" @click="$emit('checkout')">
          <CreditCard :size="18" />
          <span>Lanjut ke Pembayaran</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ShoppingBag, X, Plus, Minus, Trash2, CreditCard } from '@lucide/vue'
import { useCartStore } from '../stores/cart'

defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

defineEmits(['close', 'checkout'])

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
