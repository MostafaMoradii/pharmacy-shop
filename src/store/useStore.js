import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set, get) => ({
      // User state
      user: null,
      isAuthenticated: false,
      
      // Cart state
      cartItems: [],
      cartTotal: 0,
      
      // UI state
      isMobileMenuOpen: false,
      currentPage: 'home',
      searchQuery: '',
      selectedCategory: null,
      
      // Product filters
      priceRange: [0, 1000000],
      sortBy: 'popularity',
      showOnlyInStock: false,
      
      // Actions
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false, cartItems: [], cartTotal: 0 }),
      
      addToCart: (product, quantity = 1) => {
        const existingItem = get().cartItems.find(item => item.id === product.id);
        
        if (existingItem) {
          set(state => ({
            cartItems: state.cartItems.map(item =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            )
          }));
        } else {
          set(state => ({
            cartItems: [...state.cartItems, { ...product, quantity }]
          }));
        }
        
        // Update total
        get().updateCartTotal();
      },
      
      removeFromCart: (productId) => {
        set(state => ({
          cartItems: state.cartItems.filter(item => item.id !== productId)
        }));
        get().updateCartTotal();
      },
      
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }
        
        set(state => ({
          cartItems: state.cartItems.map(item =>
            item.id === productId ? { ...item, quantity } : item
          )
        }));
        get().updateCartTotal();
      },
      
      clearCart: () => set({ cartItems: [], cartTotal: 0 }),
      
      updateCartTotal: () => {
        const total = get().cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        set({ cartTotal: total });
      },
      
      setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
      setCurrentPage: (page) => set({ currentPage: page }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      setSelectedCategory: (category) => set({ selectedCategory: category }),
      
      setPriceRange: (range) => set({ priceRange: range }),
      setSortBy: (sortBy) => set({ sortBy }),
      setShowOnlyInStock: (show) => set({ showOnlyInStock: show }),
      
      // Order state
      orders: [],
      addOrder: (order) => set(state => ({ orders: [...state.orders, order] })),
    }),
    {
      name: 'pharmacy-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        cartItems: state.cartItems,
        cartTotal: state.cartTotal,
        orders: state.orders,
      }),
    }
  )
);

export default useStore;