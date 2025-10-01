import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Routes, Route, Navigate, useLocation } from "react-router-dom";

import ProductInfos from "@pages/ProductInfos";
import ProtectedRoute from "@security/ProtectedRoute";
import Home from "@pages/home";
import RegisterForm from "@pages/RegisterForm";
import LoginForm from "@pages/LoginForm";
import { ProfilePage } from "@pages/ProfilePage";
import Search from "@pages/Research";
import Manga from "@pages/Manga";
import Livres from "@pages/Livres";
import PopularNow from "@pages/PopularNow";
import Cart from "@pages/Panier";
import Categories from "@pages/Categories"
import Allproducts from "@pages/Allproducts";
import Accessoires from "@pages/Accessoires";
// import OrderDetails from "@pages/OrderDetails";
import CheckoutWrapper from "@pages/CheckoutWrapper";
import Footer from "@elements/Footer";
import Navbar from "@elements/Navbar";
import FAQ from "@pages/FAQ";
import OrderList from "@elements/OrderList";
import OrderDetails from "@elements/OrderDetails";
import ScrollToTop from "@elements/ScrollToTop";

import { AnimatePresence } from "framer-motion";

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <>
      <Navbar />
      <ScrollToTop />
      <AnimatePresence>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/lookFor/:pattern" element={<Search />} />
          <Route path="/inscription" element={<RegisterForm />} />
          <Route path="/connexion" element={<LoginForm />} />
          <Route path="product_infos/:id" element={<ProductInfos />} />
          <Route path="/livres">
            <Route index element={<Livres />} />
            <Route path="product_infos/:id" element={<ProductInfos />} />
          </Route>
          <Route path="/mangas">
            <Route index element={<Manga />} />
            <Route path="product_infos/:id" element={<ProductInfos />} />
          </Route>
          <Route path="/categories">
            <Route index element={<Categories />} />
            <Route path="product_infos/:id" element={<ProductInfos />} />
          </Route>

          <Route path="/accessoires">
            <Route index element={<Accessoires />} />
            <Route path="product_infos/:id" element={<ProductInfos />} />
          </Route>

          <Route path="/produits">
            <Route index element={<Allproducts />} />
            <Route path="product_infos/:id" element={<ProductInfos />} />
          </Route>
          <Route path="/panier" element={<Cart />} />

          <Route path="/populaires" element={<PopularNow />} />
          <Route path="/faq" element={<FAQ />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>
          {/* <Route path="order" element={<Navigate to="/" replace />} />
          <Route path="/order/:reference" element={<OrderList />} />
          <Route> */}

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/profile/orders" element={<OrderList />} />
            <Route path="/profile/orders/:id" element={<OrderDetails />} />
          </Route>
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="checkoutForm" element={<CheckoutWrapper />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
 