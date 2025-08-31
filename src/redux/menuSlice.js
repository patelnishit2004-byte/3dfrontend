import { createSlice } from "@reduxjs/toolkit";

const menuSlice = createSlice({
    name:"menu",
    initialState:{
        selectedMenu:[],
        menuCategory:[],
    },
    reducers:{
        setSelectedMenu:(state,action) => {
            if(!state.selectedMenu.find(item => item.name === action.payload.name)){
                state.selectedMenu.push(action.payload);
            }
        },
        setMenuCategory:(state,action) => {
            state.menuCategory = action.payload
        }
    }
});

export const {
    setSelectedMenu,
    setMenuCategory
} = menuSlice.actions;
export default menuSlice.reducer;