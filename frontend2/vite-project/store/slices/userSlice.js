import { createSlice } from "@reduxjs/toolkit";

const slice=createSlice({
    name:"myuser",
    initialState:JSON.parse(localStorage.getItem("user")) || {token:null},
    reducers:{
        login(state,action)
        {
            localStorage.setItem("user",JSON.stringify(action.payload))
            return action.payload
        },
        logout(state,action)
        {
            localStorage.removeItem("user")
            localStorage.removeItem("selectedblog")
            return {token:null}
        },
        saveunsaveblog(state,action)
        {
            if(state.saved.includes(action.payload))
            {
                state.saved=state.saved.filter((cr)=>cr!=action.payload)
            }
            else
            {
                state.saved.push(action.payload)
            }
        },
    }
})

export const {login,logout,saveunsaveblog}=slice.actions
export default slice.reducer