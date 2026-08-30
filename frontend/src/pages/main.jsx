import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import './index.css'
import CustomerSignup from './CustomerSignup.jsx'
import CustomerLogin from './CustomerLogin.jsx'
import CustomerForgotPassword from './CustomerForgotPassword.jsx'
import CustomerHome from './CustomerHome.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Routes>
      <Route path='/customer-signup' element={<CustomerSignup/>}  />
      <Route path='/customer-login' element={<CustomerLogin/>} />
      <Route path='/customer-forgot-password'  element={<CustomerForgotPassword/>} />
      <Route path='/customer-home'  element={<CustomerHome/>} />
    </Routes>
    </BrowserRouter>
  </StrictMode>,
)
