import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addItem: (state, action) => {
      const { name, image, price } = action.payload
      const existingItem = state.items.find((item) => item.name === name)
      if (existingItem) {
        existingItem.quantity += 1
      } else {
        state.items.push({ name, image, price, quantity: 1 })
      }
    },
    removeItem: (state, action) => {
      state.items = state.items.filter((item) => item.name !== action.payload)
    },
    incrementQuantity: (state, action) => {
      const item = state.items.find((item) => item.name === action.payload)
      if (item) {
        item.quantity += 1
      }
    },
    decrementQuantity: (state, action) => {
      const item = state.items.find((item) => item.name === action.payload)
      if (!item) return
      if (item.quantity > 1) {
        item.quantity -= 1
      } else {
        state.items = state.items.filter((i) => i.name !== action.payload)
      }
    },
  },
})

export const { addItem, removeItem, incrementQuantity, decrementQuantity } = cartSlice.actions
export default cartSlice.reducer
