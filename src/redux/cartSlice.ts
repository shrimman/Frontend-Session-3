import { createSlice } from '@reduxjs/toolkit'

interface CartItem {
    name: string
    price: number
    category: string
    quantity: number
}


const initialState: CartItem[] = []

const cartSlice = createSlice({
    name: 'cart',
    initialState: initialState,
    reducers: {
        cartIncrement(state, action) {
            const existingItem = state.find(item => item.name === action.payload.name);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.push({ ...action.payload, quantity: 1 });
            }
        },
        cartDecrement(state, action) {
            const existingItem = state.find(item => item.name === action.payload.name);
            if (existingItem && existingItem.quantity > 0) {
                existingItem.quantity -= 1;
            }
        },
        cartUpdateQuantity(state, action) {
            const { itemId, delta } = action.payload;
            const current = state.find((p) => p.id === itemId);
            if (!current) return;
            const nextQty = (current.quantity || 0) + delta;
            if (nextQty <= 0) {
                const index = state.findIndex(item => item.id === itemId);
                if (index !== -1) {
                    state.splice(index, 1);
                }
            } else {
                current.quantity = nextQty;
            }
        },
        getCart(state) {
            return state;
        },
        clearCart(state) {
            state = [];
            return state;
        },
        cartRemoveItemById(state, action) {
            const index = state.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.splice(index, 1);
            }
        },
        cartGetItemById(state, action) {
            return state.find(item => item.id === action.payload.id);
        }

    },
});


export const { cartIncrement, cartDecrement } = cartSlice.actions
export default cartSlice.reducer