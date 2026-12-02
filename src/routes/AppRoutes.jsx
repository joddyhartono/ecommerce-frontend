import { Route, Routes } from "react-router";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";
import Layout from "@/layouts/Layout";
import ProductPage from "@/pages/ProductPage";
import ProductDetailPage from "@/pages/ProductDetailPage";
import ProfilePage from "@/pages/ProfilePage";
import CartPage from "@/pages/CartPage";
import CheckoutPage from "@/pages/CheckoutPage";
import OrderDetailPage from "@/pages/OrderDetailPage";
import RegisterPage from "@/pages/RegisterPage";
import OpenShopPage from "@/pages/OpenShopPage";
import SellerDashboardPage from "@/pages/SellerDashboardPage";
import OrderHistoryPage from "@/pages/OrderHistoryPage";
import EditProductPage from "@/pages/EditProductPage";
import CreateProductPage from "@/pages/CreateProductPage";
import SellerStorePage from "@/pages/SellerStorePage";
import SellerProfilePage from "@/pages/SellerProfilePage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<PrivateRoute />}>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route element={<ProductPage />} path="/products" />
          <Route element={<ProductDetailPage />} path="/products/:id" />
          <Route element={<ProfilePage />} path="/profile" />
          <Route element={<CartPage />} path="/cart" />
          <Route element={<CheckoutPage />} path="/checkout" />
          <Route element={<OrderHistoryPage />} path="/orders" />
          <Route element={<OrderDetailPage />} path="/orders/:id" />
          <Route element={<OpenShopPage />} path="/seller/open" />
          <Route element={<SellerDashboardPage />} path="/seller/dashboard" />
          <Route
            element={<EditProductPage />}
            path="/seller/products/:id/edit"
          />
          <Route
            element={<CreateProductPage />}
            path="/seller/products/create"
          />
          <Route element={<SellerStorePage />} path="/seller/:id/products" />
          <Route element={<SellerProfilePage />} path="/seller/profile" />
        </Route>
      </Route>

      <Route element={<PublicRoute />}>
        <Route element={<LoginPage />} path="/login" />
        <Route element={<RegisterPage />} path="/register" />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
