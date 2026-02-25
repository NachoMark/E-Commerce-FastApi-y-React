import { configureStore } from '@reduxjs/toolkit';
// import authReducer from '../features/auth/authSlice';
import authReducer from '../features/auth/authSlice'

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // Aquí agregaremos el carrito más adelante, por ejemplo:
    // cart: cartReducer,
  },
});

// Tipos requeridos por TypeScript para usar Redux de forma segura
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;