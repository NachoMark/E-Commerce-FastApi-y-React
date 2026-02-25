import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { loginUser } from "../api";
import { setCredentials } from "../authSlice";
import type { LoginCredentials } from "../types";

export const useLogin = (onSuccessCallback?: () => void) => {
  const dispatch = useDispatch();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => loginUser(credentials),
    onSuccess: (data) => {
      // 1. Guardamos el token en nuestro estado global (Cerebro)
      dispatch(setCredentials({ access_token: data.access_token }));
      
      // 2. Ejecutamos la navegación u otra acción post-login
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      // Manejamos el error si las credenciales son incorrectas
      const errorMsg = error.response?.data?.detail || "Credenciales incorrectas";
      console.error(errorMsg);
    },
  });
};