import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      <footer className="footer sm:footer-horizontal bg-base-300 text-base-content p-10">

        {/* EasyMart */}
        <aside>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94]">
              <span className="text-xl font-black text-[#1F1A1B]">
                E
              </span>
            </div>

            <span className="text-2xl font-extrabold text-[#1F1A1B]">
              Easy<span className="text-[#6086EC]">Mart</span>
            </span>
          </div>

          <p className="mt-3 max-w-xs text-sm leading-6">
            Your trusted online marketplace. Discover amazing
            products from trusted sellers, all in one place.
          </p>

          <p className="mt-2 text-sm">
            © {new Date().getFullYear()} EasyMart
          </p>
        </aside>


        {/* Shop */}
        <nav>
          <h6 className="footer-title">Shop</h6>

          <Link to="/products" className="link link-hover">
            All Products
          </Link>

          <Link to="/categories" className="link link-hover">
            Categories
          </Link>

          <Link to="/deals" className="link link-hover">
            Today's Deals
          </Link>

          <Link to="/stores" className="link link-hover">
            Stores
          </Link>
        </nav>


        {/* Customer */}
        <nav>
          <h6 className="footer-title">Customer</h6>

          <Link to="/wishlist" className="link link-hover">
            Wishlist
          </Link>

          <Link to="/cart" className="link link-hover">
            Shopping Cart
          </Link>

          <Link to="/customer-orders" className="link link-hover">
            My Orders
          </Link>

          <Link to="/customer-login" className="link link-hover">
            My Account
          </Link>
        </nav>


        {/* Company */}
        <nav>
          <h6 className="footer-title">Company</h6>

          <Link to="/about" className="link link-hover">
            About Us
          </Link>

          {/* Contact */}
          <button
            onClick={() => setShowContact(true)}
            className="link link-hover text-left"
          >
            Contact
          </button>

          <Link to="/privacy" className="link link-hover">
            Privacy Policy
          </Link>

          <Link to="/terms" className="link link-hover">
            Terms & Conditions
          </Link>
        </nav>


        {/* Social */}
        <nav>
          <h6 className="footer-title">Follow Us</h6>

          <div className="grid grid-flow-col gap-4">

            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="transition hover:text-[#6086EC]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
              </svg>
            </a>


            {/* YouTube */}
            <a
              href="#"
              aria-label="YouTube"
              className="transition hover:text-[#F49CBB]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62-4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
              </svg>
            </a>


            {/* Twitter / X */}
            <a
              href="#"
              aria-label="Twitter"
              className="transition hover:text-[#45DBEF]"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                className="fill-current"
              >
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
              </svg>
            </a>

          </div>
        </nav>

      </footer>


      {/* Contact Modal */}
      {showContact && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
          onClick={() => setShowContact(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#1F1A1B]">
                Contact Us
              </h2>

              <button
                onClick={() => setShowContact(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-lg font-bold text-gray-600 transition hover:bg-gray-200"
              >
                ×
              </button>
            </div>

            <div className="mt-6 space-y-4">

              {/* Phone */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">
                  Phone Number
                </p>

                <a
                  href="tel:01719141225"
                  className="mt-1 block text-lg font-bold text-[#6086EC] hover:underline"
                >
                  01719141225
                </a>
              </div>

              {/* Email */}
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                <p className="text-sm font-semibold text-gray-500">
                  Email Address
                </p>

                <a
                  href="mailto:pavelmahmud711@gmail.com"
                  className="mt-1 block break-all text-lg font-bold text-[#6086EC] hover:underline"
                >
                  pavelmahmud711@gmail.com
                </a>
              </div>

            </div>

            <button
              onClick={() => setShowContact(false)}
              className="mt-6 w-full rounded-xl bg-[#1F1A1B] px-4 py-3 font-semibold text-white transition hover:bg-[#6086EC]"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}

export default Footer;