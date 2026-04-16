import { configureStore } from '@reduxjs/toolkit'
import qaReducer from './slices/DataSlice'
import authReducer from './slices/authSlice'

export const store=configureStore({
    reducer:{
        qa:qaReducer,
        auth:authReducer
    }
})