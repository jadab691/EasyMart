import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Settings,
} from "lucide-react";
import { useState, useContext } from "react";

import { CartContext } from "../Context/CartContext";

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchText, setSearchText] = useState("");

  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    const search = searchText.trim();

    if (!search) return;

    navigate(`/search?q=${encodeURIComponent(search)}`);
    setMobileMenu(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/customer-home"
          onClick={() => setMobileMenu(false)}
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94]">
            <span className="text-xl font-black text-[#1F1A1B]">
              E
            </span>
          </div>

          <span className="text-2xl font-extrabold tracking-tight text-[#1F1A1B]">
            Easy<span className="text-[#6086EC]">Mart</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex">

          {/* Search */}
          <form
            onSubmit={handleSearch}
            className="mr-2 hidden xl:block"
          >
            <div className="flex h-10 w-52 items-center rounded-full bg-gray-100 px-4 text-sm text-gray-500 transition focus-within:bg-gray-200">
              <span className="mr-2">🔍</span>

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent outline-none placeholder:text-gray-500"
              />
            </div>
          </form>

        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-3 lg:flex">

          {/* Wishlist */}
          <Link
            to="/customer-wishlist"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-[#F49CBB]/20 hover:text-[#1F1A1B]"
          >
            <Heart size={20} strokeWidth={2} />
          </Link>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition hover:bg-[#45DBEF]/20 hover:text-[#1F1A1B]"
          >
            <ShoppingCart size={20} strokeWidth={2} />

            {/* Cart Count */}
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#1F1A1B] px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </Link>

          {/* My Orders */}
          <Link
            to="/customer-orders"
            className="flex h-10 items-center rounded-full px-4 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-[#6086EC]"
          >
            My Orders
          </Link>

          {/* Profile */}
          <Link
            to="/customer-profile"
            className="ml-1 flex items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-[#1F1A1B] transition hover:border-[#6086EC] hover:bg-[#6086EC]/10"
          >
            <User size={18} />
            Profile
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenu(!mobileMenu)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[#1F1A1B] hover:bg-gray-100 lg:hidden"
        >
          {mobileMenu ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="max-h-[calc(100vh-80px)] overflow-y-auto border-t border-gray-200 bg-white px-4 pb-5 pt-4 lg:hidden">

          {/* Mobile Search */}
          <form
            onSubmit={handleSearch}
            className="mb-4"
          >
            <div className="flex h-11 items-center rounded-xl bg-gray-100 px-4 text-sm text-gray-500">
              <span className="mr-2">🔍</span>

              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-transparent outline-none placeholder:text-gray-500"
              />
            </div>
          </form>

          <nav className="flex flex-col gap-1">

            {/* Home */}
            <Link
              to="/customer-home"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              Home
            </Link>

            {/* Products */}
            <Link
              to="/customer-home"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              Products
            </Link>

            {/* Categories */}
            <Link
              to="/search"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              Categories
            </Link>

            {/* Store */}
            <Link
              to="/store/tech-world"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              Stores
            </Link>

            <div className="my-2 border-t border-gray-200" />

            {/* Wishlist */}
            <Link
              to="/customer-wishlist"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              <Heart size={19} />
              Wishlist
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              <ShoppingCart size={19} />
              Cart

              {cartCount > 0 && (
                <span className="ml-auto flex h-6 min-w-6 items-center justify-center rounded-full bg-[#1F1A1B] px-1.5 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* My Orders */}
            <Link
              to="/customer-orders"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              My Orders
            </Link>

            {/* Profile */}
            <Link
              to="/customer-profile"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              <User size={19} />
              Profile
            </Link>

            {/* Settings */}
            <Link
              to="/customer-settings"
              onClick={() => setMobileMenu(false)}
              className="flex items-center gap-3 rounded-lg px-3 py-3 font-semibold text-[#1F1A1B] hover:bg-gray-100"
            >
              <Settings size={19} />
              Settings
            </Link>

            {/* Login */}
            <Link
              to="/customer-login"
              onClick={() => setMobileMenu(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-4 py-3 font-semibold text-white transition hover:bg-[#6086EC]"
            >
              <User size={18} />
              Login
            </Link>

          </nav>
        </div>
      )}
    </header>
  );
}