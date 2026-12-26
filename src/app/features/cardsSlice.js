import { createSlice } from "@reduxjs/toolkit";


// shoes : +1


const cardSlice = createSlice({
    name: "cart",
    initialState: {
        cards: []
    },
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;

            const findItem = state.cards.find((item) => item.id == product.id)

            if (findItem) {
                findItem.quantity += 1
            }
            else {
                state.cards.push({
                    ...product,
                    quantity: 1
                })
            }

            state.cards= [...state.cards]

            // console.log(state.cards)







        }
    }
})


export const { addToCart } = cardSlice.actions;

export default cardSlice.reducer;
