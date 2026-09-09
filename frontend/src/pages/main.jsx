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


import StoreDetails from "./StoreDetails.jsx";
import StoreProducts from "./StoreProducts.jsx";
import StoreDiscounts from "./StoreDiscounts.jsx";
import StoreReviews from "./StoreReviews.jsx";
import ChatWithSeller from "./ChatWithSeller.jsx";


import SellerLogin from "./SellerLogin.jsx";
import SellerSignup from "./SellerSignup.jsx";
import SellerProfile from "./SellerProfile.jsx";

import AdminLogin from "./AdminLogin.jsx";
import AdminSignup from "./AdminSignup.jsx";
import AdminProfile from "./AdminProfile.jsx";

import SuperAdminLogin from "./SuperAdminLogin.jsx";
import SuperAdminSignup from "./SuperAdminSignup.jsx";
import SuperAdminProfile from "./SuperAdminProfile.jsx";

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

            /*
                EXISTING CUSTOMER ROUTES
             */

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

            /* 
                NEW CUSTOMER PREFIX ROUTES
             */

            <Route path='/customer/customer-signup' element={<CustomerSignup/>} />
            <Route path='/customer/customer-login' element={<CustomerLogin/>} />
            <Route path='/customer/customer-forgot-password' element={<CustomerForgotPassword/>} />
            <Route path='/customer/customer-home' element={<CustomerHome/>} />
            <Route path='/customer/cart' element={<Cart />} />
            <Route path='/customer/customer-profile' element={<CustomerProfile/>} />
            <Route path='/customer/customer-wishlist' element={<CustomerWishlist/>}/>
            <Route path='/customer/product/:id' element={<CustomerProductDetails/>} />
            <Route path='/customer/customer-orders' element={<CustomerOrders/>} />
            <Route path="/customer/about" element={<AboutUs />} />
            <Route path="/customer/privacy" element={<PrivacyPolicy />} />
            <Route path="/customer/terms" element={<TermsConditions />} />
            <Route path="/customer/customer-settings" element={<CustomerSettings />}/>
            <Route path="/customer/search" element={<SearchResults />} />
            <Route path="/customer/checkout" element={<Checkout />} />

            /* 
                STORE ROUTES
             */

            <Route path="/store/:id" element={<StoreDetails />} />
            <Route path="/store/:id/products" element={<StoreProducts />} />
            <Route path="/store/:id/discounts" element={<StoreDiscounts />} />
            <Route path="/store/:id/reviews" element={<StoreReviews />} />
            <Route path="/store/:id/chat" element={<ChatWithSeller />} />

            /* 
                EXISTING SELLER ROUTES
             */

            <Route path="/seller-login" element={<SellerLogin />} />
            <Route path="/seller-signup" element={<SellerSignup />} />
            <Route path="/seller-profile" element={<SellerProfile />} />

            /* 
                SELLER PREFIX ROUTES
             */

            <Route
              path="/seller/seller-login"
              element={<SellerLogin />}
            />

            <Route
              path="/seller/seller-signup"
              element={<SellerSignup />}
            />

            <Route
              path="/seller/seller-profile"
              element={<SellerProfile />}
            />

            <Route
              path="/seller/profile"
              element={<SellerProfile />}
            />

            /* 
                EXISTING ADMIN ROUTES
            */

            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/admin-signup" element={<AdminSignup />} />
            <Route path="/admin-profile" element={<AdminProfile />} />

            /* 
                ADMIN PREFIX ROUTES
             */

            <Route
              path="/admin/admin-login"
              element={<AdminLogin />}
            />

            <Route
              path="/admin/admin-signup"
              element={<AdminSignup />}
            />

            <Route
              path="/admin/admin-profile"
              element={<AdminProfile />}
            />

            <Route
              path="/admin/profile"
              element={<AdminProfile />}
            />

            /* 
                EXISTING SUPER ADMIN ROUTES
            */

            <Route
              path="/super-admin-login"
              element={<SuperAdminLogin />}
            />

            <Route
              path="/super-admin-signup"
              element={<SuperAdminSignup />}
            />

            <Route
              path="/super-admin-profile"
              element={<SuperAdminProfile />}
            />

            /*
                SUPER ADMIN PREFIX ROUTES
            */

            <Route
              path="/super-admin/super-admin-login"
              element={<SuperAdminLogin />}
            />

            <Route
              path="/super-admin/super-admin-signup"
              element={<SuperAdminSignup />}
            />

            <Route
              path="/super-admin/super-admin-profile"
              element={<SuperAdminProfile />}
            />

            <Route
              path="/super-admin/profile"
              element={<SuperAdminProfile />}
            />

          </Routes>
        </BrowserRouter>
      </WishlistProvider>
    </CartProvider>
  </StrictMode>,
)