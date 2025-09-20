import { createSlice } from "@reduxjs/toolkit";

const slice=createSlice({
    name:"selectedblog",
    initialState:JSON.parse(localStorage.getItem("selectedblog"))||{},
    reducers:{
        addBlog(state,action)
        {
            localStorage.setItem("selectedblog",JSON.stringify(action.payload))
            return action.payload
        },
        removeBlog(state,action)
        {
            console.log("hiiiii");
            localStorage.removeItem("selectedblog")
            return {}
        },
        likeunlikeBlog(state,action)
        {
            if(state.likes.includes(action.payload))
            {
                state.likes=state.likes.filter((cre)=>cre!=action.payload)
            }
            else
            {
                state.likes.push(action.payload)
            }
        },
        addComment(state,action)
        {
            state.comment.push(action.payload)
        },
        deletecomment(state,action)
        {
            state.comment=state.comment.filter((com)=>action.payload!=com._id)
        }
    }
})

export default slice.reducer
export const {addBlog,removeBlog,likeunlikeBlog,addComment,deletecomment}=slice.actions