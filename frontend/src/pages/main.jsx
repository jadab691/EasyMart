import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'

import CustomerSignup from "./CustomerSignup.jsx";
import CustomerLogin from "./CustomerLogin.jsx";
import CustomerForgotPassword from "./CustomerForgotPassword.jsx";
import CustomerHome from "./CustomerHome.jsx";
import Cart from "./Cart.jsx";

import CartProvider from "../Context/CartContext.jsx";
import CustomerProfile from "./CustomerProfile.jsx";
import WishlistProvider from "../Context/WishlistContext.jsx";
import CustomerWishlist from "./CustomerWishlist.jsx";
import CustomerProductDetails from "./CustomerProductDetails.jsx";
import CustomerOrders from "./CustomerOrders.jsx";
import AboutUs from "./AboutUs.jsx";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import TermsConditions from "./TermsConditions.jsx";
import CustomerSettings from "./CustomerSettings.jsx";
import SearchResults from "./SearchResults.jsx";
import Checkout from "./Checkout.jsx";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <WishlistProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path='/' element={<CustomerHome/>} />
            <Route path='/customer-signup' element={<CustomerSignup/>} />
            <Route path='/customer-login' element={<CustomerLogin/>} />
            <Route path='/customer-forgot-password' element={<CustomerForgotPassword/>} />
            <Route path='/customer-home' element={<CustomerHome/>} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/customer-profile' element={<CustomerProfile/>} />
            <Route path='/customer-wishlist' element={<CustomerWishlist/>}/>
            <Route path='/product/:id' element={<CustomerProductDetails/>} />
            <Route path='/customer-orders' element={<CustomerOrders/>} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsConditions />} />
            <Route path="/customer-settings" element={<CustomerSettings />}/>
            <Route path="/search" element={<SearchResults />} />
            <Route path="/checkout" element={<Checkout />} />
          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  </StrictMode>,
)