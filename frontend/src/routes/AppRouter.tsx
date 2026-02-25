import { Routes, Route, Navigate } from "react-router-dom";
import { LoginForm } from "../features/auth/components/LoginForm";
import { ProtectedRoute } from "./ProtectedRoute";
import { AdminRoute } from "./AdminRoute"; // <-- 1. Importamos el nuevo guardia
import { Layout } from "../components/Layout";
import { ProductList } from "../features/products/views/ProductList";
import { Cart } from "../features/cart/views/Cart";
import { AdminDashboard } from "../features/admin/views/AdminDashboard";
import { ProductForm } from "../features/admin/views/ProductForm";
import { MyOrders } from "../features/orders/views/MyOrders";
import { EditProduct } from "../features/admin/views/EditProduct";
import { CategoryManagement } from "../features/admin/views/CategoryManagement";
import { ProductDetail } from "../features/products/views/ProductDetail";
import { Register } from "../features/auth/components/RegisterForm";
import { Navbar } from "../components/Navbar";
import { AdminOrders } from "../features/admin/views/AdminOrders";
export const AppRouter = () => {
  return (
    <>
      <Navbar />
      <main className="container px-4 py-8 mx-auto">
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<Register />} />
          <Route path="/" element={<ProductList />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />

          {/* Rutas Protegidas (Cualquier usuario logueado) */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/orders" element={<MyOrders />} />

              {/* 2. Envolvemos la ruta del admin con nuestro nuevo AdminRoute */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/new-product" element={<ProductForm />} />
                <Route
                  path="/admin/edit-product/:id"
                  element={<EditProduct />}
                />
                <Route
                  path="/admin/categories"
                  element={<CategoryManagement />}
                />
                <Route path="/admin/orders" element={<AdminOrders />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
};
