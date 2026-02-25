import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../api";

export const useRegister = (onSuccessCallback?: () => void) => {
  return useMutation({
    mutationFn: registerUser,
    onSuccess: () => {
      if (onSuccessCallback) onSuccessCallback();
    },
    onError: (error: any) => {
      const errorMsg = error.response?.data?.detail || "Hubo un error al registrarse. Intenta con otro correo.";
      console.error(errorMsg);
    },
  });
};