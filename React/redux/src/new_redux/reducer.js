import { ADD_TO_CART } from "./action";

const initialState = {
    cart: []
};

function cartReducer(state = initialState, action) {
    switch (action.type) {
        case ADD_TO_CART:
            const existingItemIndex = state.cart.find(item => item.id === action.payload.id);
            if (existingItemIndex !== -1) {
               
                const updatedCart = [...state.cart];
                updatedCart[existingItemIndex].count += 1;
                return {
                    ...state,
                    cart: updatedCart
                };
            } else {
                
                return {
                    ...state,
                    cart: [...state.cart, { ...action.payload, count: 1 }]
                };
            }
        case 'REMOVE_FROM_CART':
    const itemIndex = state.cart.findIndex(item => item.id === action.payload);
    if (itemIndex !== -1) {
        const updatedCart = [...state.cart];
        if (updatedCart[itemIndex].count > 1) {
            updatedCart[itemIndex].count -= 1;
        } else {
            updatedCart.splice(itemIndex, 1); 
        }
        return {
            ...state,
            cart: updatedCart
        };
    }
    return state;


        default:
            return state;
    }
}

export default cartReducer;
