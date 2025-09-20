import { createSlice } from "@reduxjs/toolkit";

const slice=createSlice({
    name:"comment",
    initialState:{
        isOpen:false
    },
    reducers:{
        setOpen(state,action)
        {
            if(!action.payload)
            {
                state.isOpen=!state.isOpen
            }
            else
            {
                state.isOpen=false
            }
        }
}})

export default slice.reducer
export const {setOpen}=slice.actions