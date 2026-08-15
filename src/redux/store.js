import { configureStore } from '@reduxjs/toolkit';
import erpReducer from './slices/erpSlice';

export const store = configureStore({
  reducer: {
    erp: erpReducer
  }
});
