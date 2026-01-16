import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Products from "./pages/Products";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

export default function App() {
  const [auth, setAuth] = useState({
    loading: true,
    authenticated: false,
  });

  useEffect(() => {
    fetch("http://localhost:3000/auth/checkauth", {
      credentials: "include",
    })
      .then(res => res.json())
      .then(data => {
        setAuth({
          loading: false,
          authenticated: data.authenticated,
        });
      })
      .catch(() => {
        setAuth({ loading: false, authenticated: false });
      });
  }, []);

  if (auth.loading) return <p>Loading...</p>;

  return (
    <Routes>
      <Route path="/" element={
        <PublicRoute authenticated={auth.authenticated}>
          <Home />
        </PublicRoute>
      } />

      <Route path="/login" element={
        <PublicRoute authenticated={auth.authenticated}>
          <Login />
        </PublicRoute>
      } />

      <Route path="/signup" element={
        <PublicRoute authenticated={auth.authenticated}>
          <Signup />
        </PublicRoute>
      } />

      <Route path="/products" element={
        <ProtectedRoute authenticated={auth.authenticated}>
          <Products />
        </ProtectedRoute>
      } />
    </Routes>
  );
}


// test