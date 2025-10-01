import "./App.css";
import * as React from "react";
import { BrowserRouter, Routes, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "@hooks/useContext";
import { EmballerProvider } from "@hooks/EmballerContext";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { useEffect } from "react";
import AnimatedRoutes from "./Components/Elements/AnimatedRoutes";

function AlwaysAtTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <AuthProvider>
        <EmballerProvider>
          <BrowserRouter>
            <AlwaysAtTop />
            <AnimatedRoutes />
          </BrowserRouter>
        </EmballerProvider>
      </AuthProvider>
    </>
  );
}
