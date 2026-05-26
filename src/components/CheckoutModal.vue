<template>
  <div 
    class="modal-overlay" 
    :class="{ active: isOpen }" 
    @click.self="handleClose"
  >
    <div class="checkout-modal">
      <!-- Header -->
      <div class="modal-header">
        <h2 class="modal-title">{{ modalTitle }}</h2>
        <button v-if="step !== 3 && !isProcessing" class="drawer-close" @click="handleClose">
          <X :size="24" />
        </button>
      </div>

      <!-- Body -->
      <div class="modal-body">
        <!-- STEP 1: Customer Details -->
        <div v-if="step === 1" class="form-flow">
          <div class="form-group">
            <label class="form-label" for="customerName">Nama Pelanggan *</label>
            <input 
              type="text" 
              id="customerName" 
              class="form-input" 
              v-model="customerInfo.name" 
              placeholder="Masukkan nama Anda"
              required
            />
            <span v-if="errors.name" style="color: #ef4444; font-size: 0.8rem;">Nama wajib diisi</span>
          </div>

          <div class="form-group" style="margin-top: 1rem;">
            <label class="form-label" for="tableNumber">Nomor Meja *</label>
            <input 
              type="number" 
              id="tableNumber" 
              class="form-input" 
              v-model="customerInfo.tableNumber" 
              placeholder="Contoh: 5, 12, 18"
              required
              min="1"
            />
            <span v-if="errors.table" style="color: #ef4444; font-size: 0.8rem;">Nomor meja wajib diisi</span>
          </div>

          <div class="form-group" style="margin-top: 1rem;">
            <label class="form-label" for="orderNotes">Catatan Tambahan (Opsional)</label>
            <textarea 
              id="orderNotes" 
              class="form-input" 
              v-model="customerInfo.notes" 
              placeholder="Contoh: Kopi kurang manis, es dipisah, dll."
              rows="3"
            ></textarea>
          </div>
        </div>

        <!-- STEP 2: Payment Method -->
        <div v-else-if="step === 2" class="payment-flow">
          <p class="form-label" style="margin-bottom: 0.75rem;">Pilih Metode Pembayaran *</p>
          <div class="payment-selector">
            <div 
              class="payment-option-card"
              :class="{ selected: selectedPayment === 'qris' }"
              @click="selectedPayment = 'qris'"
            >
              <QrCode :size="28" />
              <span class="payment-option-title">QRIS / E-Wallet</span>
            </div>

            <div 
              class="payment-option-card"
              :class="{ selected: selectedPayment === 'cashier' }"
              @click="selectedPayment = 'cashier'"
            >
              <Coins :size="28" />
              <span class="payment-option-title">Bayar di Kasir</span>
            </div>

            <div 
              class="payment-option-card"
              :class="{ selected: selectedPayment === 'card' }"
              @click="selectedPayment = 'card'"
            >
              <CreditCard :size="28" />
              <span class="payment-option-title">Kartu Kredit/Debit</span>
            </div>
          </div>

          <div style="margin-top: 1.5rem; text-align: center; color: var(--text-secondary); font-size: 0.9rem;">
            <p v-if="selectedPayment === 'qris'">
              QR Code akan dibuat secara otomatis untuk pembayaran instan Anda.
            </p>
            <p v-else-if="selectedPayment === 'cashier'">
              Tunjukkan nomor meja Anda ke kasir untuk menyelesaikan transaksi tunai.
            </p>
            <p v-else-if="selectedPayment === 'card'">
              Mendukung jaringan Visa, Mastercard, dan GPN.
            </p>
          </div>
        </div>

        <!-- Processing State -->
        <div v-else-if="isProcessing" style="text-align: center; padding: 3rem 1rem; display: flex; flex-direction: column; align-items: center; gap: 1rem;">
          <Loader2 class="animate-spin" :size="48" style="color: var(--accent-color); animation: spin 1.2s linear infinite;" />
          <h3 style="font-family: var(--font-sans); font-weight: 600;">Memproses Pesanan Anda...</h3>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">Mohon tunggu sebentar selagi kami mencatat transaksi Anda.</p>
        </div>

        <!-- STEP 3: Receipt (Order Success) -->
        <div v-else-if="step === 3" class="receipt-flow" style="padding-bottom: 1rem;">
          <div class="receipt-wrapper">
            <div class="receipt-header">
              <span class="receipt-brand">CAFÉ D'ÉTOILE</span>
              <span class="receipt-info">Jl. Lavender No. 42, Bandung</span>
              <span class="receipt-info">Telp: (022) 7654-3210</span>
              <span class="receipt-info" style="margin-top: 0.5rem; font-weight: bold;">
                ORDER ID: {{ receiptData.orderId }}
              </span>
              <span class="receipt-info">Tanggal: {{ receiptData.date }}</span>
            </div>

            <div class="receipt-info-customer" style="font-size: 0.8rem; margin-bottom: 1rem; border-bottom: 1px dashed #705b51; padding-bottom: 0.5rem;">
              <div>Pelanggan: {{ receiptData.customerName }}</div>
              <div>Nomor Meja: Meja #{{ receiptData.tableNumber }}</div>
              <div>Metode: {{ formatPaymentMethod(receiptData.paymentMethod) }}</div>
              <div v-if="receiptData.notes">Catatan: "{{ receiptData.notes }}"</div>
            </div>

            <!-- Items -->
            <div class="receipt-items">
              <div 
                v-for="item in receiptData.items" 
                :key="item.id" 
                class="receipt-item-row"
              >
                <span class="receipt-item-name">{{ item.name }} (x{{ item.quantity }})</span>
                <span>{{ formatPrice(item.price * item.quantity) }}</span>
              </div>
            </div>

            <!-- Totals -->
            <div class="receipt-totals">
              <div class="receipt-row">
                <span>Subtotal</span>
                <span>{{ formatPrice(receiptData.subtotal) }}</span>
              </div>
              <div class="receipt-row">
                <span>Pajak (10%)</span>
                <span>{{ formatPrice(receiptData.tax) }}</span>
              </div>
              <div class="receipt-row bold" style="margin-top: 0.5rem;">
                <span>TOTAL</span>
                <span>{{ formatPrice(receiptData.total) }}</span>
              </div>
            </div>

            <div class="receipt-footer">
              <div class="success-stamp">LUNAS</div>
              <p>Terima kasih atas kunjungan Anda!</p>
              <p>Pesanan Anda sedang disiapkan oleh barista kami.</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div v-if="!isProcessing" class="modal-footer">
        <!-- Cancel/Back -->
        <button 
          v-if="step === 1" 
          class="btn-secondary" 
          @click="handleClose"
        >
          Batal
        </button>
        <button 
          v-else-if="step === 2" 
          class="btn-secondary" 
          @click="step = 1"
        >
          Kembali
        </button>

        <!-- Next/Pay/Finish -->
        <button 
          v-if="step === 1" 
          class="btn-primary" 
          @click="goToStep2"
        >
          Lanjut ke Pembayaran
        </button>
        <button 
          v-else-if="step === 2" 
          class="btn-primary" 
          @click="processPayment"
        >
          Selesaikan Pembayaran
        </button>
        <button 
          v-else-if="step === 3" 
          class="btn-primary" 
          @click="completeCheckout"
        >
          Selesai & Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { X, QrCode, Coins, CreditCard, Loader2 } from '@lucide/vue'
import { useCartStore } from '../stores/cart'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['close', 'success'])

const cartStore = useCartStore()
const step = ref(1)
const isProcessing = ref(false)
const selectedPayment = ref('qris')

const customerInfo = reactive({
  name: '',
  tableNumber: '',
  notes: ''
})

const errors = reactive({
  name: false,
  table: false
})

const receiptData = reactive({
  orderId: '',
  date: '',
  customerName: '',
  tableNumber: '',
  paymentMethod: '',
  notes: '',
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0
})

const modalTitle = computed(() => {
  if (step.value === 1) return 'Detail Pesanan'
  if (step.value === 2) return 'Metode Pembayaran'
  if (step.value === 3) return 'Transaksi Berhasil'
  return ''
})

const goToStep2 = () => {
  errors.name = !customerInfo.name.trim()
  errors.table = !customerInfo.tableNumber

  if (!errors.name && !errors.table) {
    step.value = 2
  }
}

const processPayment = () => {
  isProcessing.value = true
  
  // Simulate API processing delay
  setTimeout(() => {
    isProcessing.value = false
    step.value = 3
    
    // Lock in receipt details from current cart & info
    const now = new Date()
    receiptData.orderId = 'CE-' + Math.floor(1000 + Math.random() * 9000)
    receiptData.date = now.toLocaleString('id-ID', {
      dateStyle: 'medium',
      timeStyle: 'short'
    })
    receiptData.customerName = customerInfo.name
    receiptData.tableNumber = customerInfo.tableNumber
    receiptData.paymentMethod = selectedPayment.value
    receiptData.notes = customerInfo.notes
    receiptData.items = [...cartStore.cart]
    receiptData.subtotal = cartStore.cartSubtotal
    receiptData.tax = cartStore.cartTax
    receiptData.total = cartStore.cartTotal
  }, 1800)
}

const completeCheckout = () => {
  // Clear cart and reset local state
  cartStore.clearCart()
  resetForm()
  emit('success')
}

const handleClose = () => {
  if (step.value !== 3 && !isProcessing.value) {
    emit('close')
  }
}

const resetForm = () => {
  step.value = 1
  selectedPayment.value = 'qris'
  customerInfo.name = ''
  customerInfo.tableNumber = ''
  customerInfo.notes = ''
  errors.name = false
  errors.table = false
}

const formatPaymentMethod = (method) => {
  if (method === 'qris') return 'QRIS / E-Wallet'
  if (method === 'cashier') return 'Bayar di Kasir'
  if (method === 'card') return 'Kartu Kredit / Debit'
  return method
}

const formatPrice = (value) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(value)
}
</script>

<style>
@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
</style>
