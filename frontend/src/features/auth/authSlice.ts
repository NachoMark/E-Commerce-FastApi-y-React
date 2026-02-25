import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type AuthState } from './types';

// 1. Función ayudante para "abrir" el Token y leer qué hay adentro
const getUserInfoFromToken = (token: string | null) => {
  if (!token) return { isAuthenticated: false, isAdmin: false };
  try {
    // El token tiene 3 partes separadas por puntos. La del medio (índice 1) tiene los datos.
    const payload = token.split('.')[1];
    const decoded = JSON.parse(atob(payload)); // atob decodifica Base64
    
    // Aquí verificamos si es admin
    // el token podría tener un campo "role", o simplemente verificamos el email.
    const isAdmin = decoded.role === 'admin';
    
    return { isAuthenticated: true, isAdmin };
  } catch (error) {
    return { isAuthenticated: false, isAdmin: false };
  }
};

// 2. Calculamos el estado inicial leyendo el LocalStorage
const savedToken = localStorage.getItem('token');
const { isAuthenticated, isAdmin } = getUserInfoFromToken(savedToken);

// 3. Extendemos nuestro estado para incluir isAdmin
interface ExtendedAuthState extends AuthState {
  isAdmin: boolean;
}

const initialState: ExtendedAuthState = {
  token: savedToken,
  isAuthenticated,
  isAdmin,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ access_token: string }>) => {
      const { access_token } = action.payload;
      state.token = access_token;
      localStorage.setItem('token', access_token);
      
      // Cuando inicia sesión, calculamos inmediatamente si es admin
      const info = getUserInfoFromToken(access_token);
      state.isAuthenticated = info.isAuthenticated;
      state.isAdmin = info.isAdmin;
    },
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      state.isAdmin = false;
      localStorage.removeItem('token');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;