import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'

import CustomerSignup from "./CustomerSignup.jsx";
import CustomerLogin from "./CustomerLogin.jsx";
import CustomerForgotPassword from "./CustomerForgotPassword.jsx";
import CustomerHome from "./CustomerHome.jsx";
import Cart from "./Cart.jsx";

import CartProvider from "../Context/CartContext.jsx";
import CustomerProfile from "./CustomerProfile.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<CustomerHome/>} />
          <Route path='/customer-signup' element={<CustomerSignup/>} />
          <Route path='/customer-login' element={<CustomerLogin/>} />
          <Route path='/customer-forgot-password' element={<CustomerForgotPassword/>} />
          <Route path='/customer-home' element={<CustomerHome/>} />
           <Route path='/cart' element={<Cart />}/>
           <Route path='/customer-profile' element={<CustomerProfile/>} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  </StrictMode>,
)