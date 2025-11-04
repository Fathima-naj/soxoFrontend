import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from 'axios'

export const userLogin=createAsyncThunk(
    '/userLogin',async(email,password)=>{
       const res=await axios.post('http://localhost:5000/api/user/login',email,password)
       return res.data
    }
)

const initialState={
   user:[],
    loading:false,
    error:null
}

const loginSlice=createSlice({
    name:'user',
    initialState,
    extraReducers:(builder)=>{
        builder
        .addCase(userLogin.fulfilled,(state,action)=>{
           state.user=action.payload
        })
    }
})

export default loginSlice.actions