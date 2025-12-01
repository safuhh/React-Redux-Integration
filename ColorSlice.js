import { createSlice } from "@reduxjs/toolkit";
const slice = createSlice({
    name:"color",
    initialState:{
        value:"red"
    },
    reducers:{
        changecolor:(state,action)=>{
            state.value=action.payload;
        },
        
    }
})
export const {changecolor} = slice.actions;
export default slice.reducer;