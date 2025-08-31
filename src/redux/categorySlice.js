import { createSlice } from "@reduxjs/toolkit";

const categorySlice = createSlice({
    name:"category",
    initialState:{
        Recommended:0,
        Indian_Breakfast:0,
        Quick_Bites:0,
        Indian_Starter:0,
        Chinese_Starter:0,
        Tandoor_Starter:0
    },
    reducers:{
        setRecommended:(state,action) => {
            state.Recommended = state.Recommended + 1;
        },
        setIndian_Breakfast:(state,action) => {
            state.Indian_Breakfast = state.Indian_Breakfast + 1;
        },
        setQuick_Bites:(state,action) => {
            state.Quick_Bites = state.Quick_Bites + 1;
        },
        setIndian_Starter:(state,action) => {
            state.Indian_Starter = state.Indian_Starter + 1;
        },
        setChinese_Starter:(state,action) => {
            state.Chinese_Starter = state.Chinese_Starter + 1;
        },
        setTandoor_Starter:(state,action) => {
            state.Tandoor_Starter = state.Tandoor_Starter + 1;
        }
    }
});

export const {
    setRecommended,
    setChinese_Starter,
    setIndian_Breakfast,
    setQuick_Bites,
    setTandoor_Starter,
    setIndian_Starter,
} = categorySlice.actions;
export default categorySlice.reducer;