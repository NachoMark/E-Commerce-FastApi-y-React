import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";

import { store } from "./store";
import App from "./App.tsx";
import "./index.css";

// Creamos el cliente de TanStack Query
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* 1. Conectamos Redux */}
    <Provider store={store}>
      {/* 2. Conectamos TanStack Query */}
      <QueryClientProvider client={queryClient}>
        {/* 3. Conectamos React Router */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
