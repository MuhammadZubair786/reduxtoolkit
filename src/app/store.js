import { configureStore } from "@reduxjs/toolkit";
import productReducers from './features/productsSlice'
import cardsReducers from './features/cardsSlice'

export const store = configureStore({
    reducer:{
        products : productReducers,
        cards : cardsReducers
      
    }
})