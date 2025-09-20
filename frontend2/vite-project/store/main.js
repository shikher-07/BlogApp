import { configureStore } from '@reduxjs/toolkit'
import userSlice from "./slices/userSlice"
import selectedSlice from "./slices/selected_Blog"
import commentSlice from "./slices/commentSlice"
export const store=configureStore({
    reducer:{
        user:userSlice,
        blog:selectedSlice,
        comment:commentSlice
    }
})