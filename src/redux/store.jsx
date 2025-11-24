import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/Slice/CartSlice";


export const store = configureStore({
    reducer : {
        cart: cartReducer
    },
});