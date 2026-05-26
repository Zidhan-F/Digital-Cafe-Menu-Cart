import { defineStore } from 'pinia'

export const useCartStore = defineStore('cart', {
  state: () => ({
    menuItems: [
      {
        id: 1,
        name: 'Espresso Double Shot',
        category: 'coffee',
        price: 22000,
        rating: 4.8,
        description: 'Ekstrak kopi murni ganda yang pekat dan aromatik dari biji kopi arabika pilihan berkualitas tinggi.',
        image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=500&auto=format&fit=crop&q=60',
        badge: 'Classic'
      },
      {
        id: 2,
        name: 'Velvety Café Latte',
        category: 'coffee',
        price: 32000,
        rating: 4.9,
        description: 'Kombinasi espresso premium dengan steamed milk lembut dan lapisan micro-foam tipis yang manis alami.',
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?w=500&auto=format&fit=crop&q=60',
        badge: 'Best Seller'
      },
      {
        id: 3,
        name: 'Caramel Macchiato',
        category: 'coffee',
        price: 38000,
        rating: 4.7,
        description: 'Espresso berlapis dengan sirup vanila manis, susu hangat, dan sentuhan drizzle saus karamel gurih.',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500&auto=format&fit=crop&q=60',
        badge: 'Signature'
      },
      {
        id: 4,
        name: 'Ceremonial Matcha Latte',
        category: 'tea',
        price: 34000,
        rating: 4.6,
        description: 'Bubuk matcha Uji Jepang premium diseduh dengan susu hangat gurih, menciptakan rasa umami manis seimbang.',
        image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=500&auto=format&fit=crop&q=60',
        badge: 'Healthy'
      },
      {
        id: 5,
        name: 'Royal Earl Grey Tea',
        category: 'tea',
        price: 25000,
        rating: 4.5,
        description: 'Seduhan teh hitam beraroma minyak bergamot jeruk purut segar yang menenangkan jiwa.',
        image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=60',
        badge: 'Relaxing'
      },
      {
        id: 6,
        name: 'Golden Butter Croissant',
        category: 'pastries',
        price: 28000,
        rating: 4.8,
        description: 'Pastry Prancis klasik berlipat renyah (flaky) di luar, namun berongga lembut dan kaya akan mentega di dalam.',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&auto=format&fit=crop&q=60',
        badge: 'Fresh Daily'
      },
      {
        id: 7,
        name: 'Chocolate Almond Danish',
        category: 'pastries',
        price: 32000,
        rating: 4.7,
        description: 'Pastry renyah dengan isian cokelat Belgia manis pekat dan taburan irisan kacang almond panggang gurih.',
        image: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?w=500&auto=format&fit=crop&q=60',
        badge: 'Sweet'
      },
      {
        id: 8,
        name: 'Blueberry Cheesecake',
        category: 'dessert',
        price: 42000,
        rating: 4.9,
        description: 'Kue keju padat nan lembut dengan alas biskuit renyah gurih, disiram saus blueberry asam segar buatan rumah.',
        image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&auto=format&fit=crop&q=60',
        badge: 'Premium'
      },
      {
        id: 9,
        name: 'Fettuccine Carbonara',
        category: 'mains',
        price: 52000,
        rating: 4.8,
        description: 'Pasta fettuccine al dente diselimuti saus krim kuning telur, keju parmesan berlimpah, smoked beef, dan jamur.',
        image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=500&auto=format&fit=crop&q=60',
        badge: 'Must Try'
      },
      {
        id: 10,
        name: 'Gourmet Club Sandwich',
        category: 'mains',
        price: 45000,
        rating: 4.7,
        description: 'Roti gandum panggang berlapis dada ayam panggang juicy, telur setengah matang, beef bacon, sayur segar, dan mayo.',
        image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?w=500&auto=format&fit=crop&q=60',
        badge: 'Filling'
      }
    ],
    cart: [],
    activeCategory: 'all',
    searchQuery: '',
    toastMessage: '',
    showToast: false
  }),

  getters: {
    filteredMenuItems(state) {
      return state.menuItems.filter(item => {
        const matchesCategory = state.activeCategory === 'all' || item.category === state.activeCategory
        const matchesSearch = item.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                              item.description.toLowerCase().includes(state.searchQuery.toLowerCase())
        return matchesCategory && matchesSearch
      })
    },
    cartTotalItems(state) {
      return state.cart.reduce((sum, item) => sum + item.quantity, 0)
    },
    cartSubtotal(state) {
      return state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    },
    cartTax(state) {
      return Math.round(this.cartSubtotal * 0.1) // 10% tax
    },
    cartTotal(state) {
      return this.cartSubtotal + this.cartTax
    }
  },

  actions: {
    addToCart(item) {
      const existingItem = this.cart.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        this.cart.push({
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: 1
        })
      }
      this.triggerToast(`${item.name} berhasil ditambahkan ke keranjang!`)
    },
    
    removeFromCart(itemId) {
      const index = this.cart.findIndex(item => item.id === itemId)
      if (index !== -1) {
        const itemName = this.cart[index].name
        this.cart.splice(index, 1)
        this.triggerToast(`${itemName} dihapus dari keranjang.`)
      }
    },

    updateQuantity(itemId, quantity) {
      const item = this.cart.find(cartItem => cartItem.id === itemId)
      if (item) {
        item.quantity = quantity
        if (item.quantity <= 0) {
          this.removeFromCart(itemId)
        }
      }
    },

    clearCart() {
      this.cart = []
    },

    setCategory(category) {
      this.activeCategory = category
    },

    setSearchQuery(query) {
      this.searchQuery = query
    },

    triggerToast(message) {
      this.toastMessage = message
      this.showToast = true
      
      // Auto close after 2.5 seconds
      setTimeout(() => {
        this.showToast = false
      }, 2500)
    }
  }
})
