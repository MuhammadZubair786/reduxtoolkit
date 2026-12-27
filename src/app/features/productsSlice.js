import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProduct = createAsyncThunk(
    "products/fetchProducts",
    async()=>{
        const response = await fetch("https://dummyjson.com/products")
        console.log("test")
        if(!response.ok){
            throw new Error("Product not fetch")
        }
        const data = await response.json();
        console.log(data)
        console.log("test")
        return data.products
    }

)

const productsSlice = createSlice({
    name:"products",
    initialState:{
        items : [],
        status:"idle",
        error:null
    },
    reducers:{},
    extraReducers : (builder)=>{
        builder
        .addCase(fetchProduct.pending,(state)=>{
            state.status="loading";
            state.error=null;

        })
        .addCase(fetchProduct.fulfilled,(state,action)=>{
            state.status="success";
            state.items=action.payload
        })
        .addCase(fetchProduct.rejected,(state,action)=>{
            state.status="failed";
            state.error=action.error.message
        })
    }
})

export default productsSlice.reducer;
