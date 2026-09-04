import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Smartphone,
  Laptop,
  Shirt,
  Home,
  Dumbbell,
  Sparkles,
  Zap,
} from "lucide-react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

function CustomerHome() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Electronics",
      icon: Laptop,
      color: "bg-[#6086EC]/10",
    },
    {
      name: "Fashion",
      icon: Shirt,
      color: "bg-[#F49CBB]/20",
    },
    {
      name: "Phones",
      icon: Smartphone,
      color: "bg-[#45DBEF]/15",
    },
    {
      name: "Home & Living",
      icon: Home,
      color: "bg-[#B0FF94]/40",
    },
    {
      name: "Sports",
      icon: Dumbbell,
      color: "bg-[#6086EC]/10",
    },
    {
      name: "Beauty",
      icon: Sparkles,
      color: "bg-[#F49CBB]/20",
    },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: "Wireless Noise Cancelling Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      price: 2500,
      oldPrice: 3200,
      rating: 4.8,
      reviews: 120,
      discount: 22,
    },
    {
      id: 2,
      name: "Premium Smart Watch Series 8",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      price: 4500,
      oldPrice: 5800,
      rating: 4.7,
      reviews: 95,
      discount: 22,
    },
    {
      id: 3,
      name: "Minimal White Sneakers",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
      price: 2800,
      oldPrice: 3500,
      rating: 4.9,
      reviews: 210,
      discount: 20,
    },
    {
      id: 4,
      name: "Modern Backpack for Everyday Use",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
      price: 1800,
      oldPrice: 2300,
      rating: 4.6,
      reviews: 76,
      discount: 22,
    },
  ];

  const discountProducts = [
    {
      id: 5,
      name: "Classic Leather Watch",
      image:
        "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700",
      price: 2200,
      oldPrice: 3200,
      rating: 4.7,
      reviews: 82,
      discount: 31,
    },
    {
      id: 6,
      name: "Premium Sunglasses",
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700",
      price: 1200,
      oldPrice: 1800,
      rating: 4.5,
      reviews: 64,
      discount: 33,
    },
    {
      id: 7,
      name: "Modern Desk Lamp",
      image:
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=700",
      price: 950,
      oldPrice: 1400,
      rating: 4.8,
      reviews: 105,
      discount: 32,
    },
    {
      id: 8,
      name: "Portable Bluetooth Speaker",
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
      price: 1650,
      oldPrice: 2200,
      rating: 4.6,
      reviews: 91,
      discount: 25,
    },
  ];

  const popularProducts = [
    {
      id: 9,
      name: "Premium Running Shoes",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",
      price: 3200,
      oldPrice: 3900,
      rating: 4.9,
      reviews: 340,
      discount: 18,
    },
    {
      id: 10,
      name: "Modern Smartphone",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
      price: 18500,
      oldPrice: 21000,
      rating: 4.8,
      reviews: 430,
      discount: 12,
    },
    {
      id: 11,
      name: "Stylish Casual Backpack",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
      price: 1900,
      oldPrice: 2500,
      rating: 4.7,
      reviews: 184,
      discount: 24,
    },
    {
      id: 12,
      name: "Wireless Gaming Headset",
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=700",
      price: 3500,
      oldPrice: 4300,
      rating: 4.8,
      reviews: 267,
      discount: 19,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">

      <Navbar />

      {/* =====================================================
          HERO SECTION
      ====================================================== */}
      <section className="relative overflow-hidden bg-[#F7F8FA]">

        {/* Decorative shapes */}
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#B0FF94]/30 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#6086EC]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">

          {/* Hero Content */}
          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#B0FF94] bg-[#B0FF94]/30 px-4 py-2 text-sm font-semibold text-[#1F1A1B]">
              <Sparkles size={16} />
              Your trusted online marketplace
            </div>

            <h1 className="max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Everything you need,
              <span className="block text-[#6086EC]">
                all in one place.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-gray-600 sm:text-lg">
              Discover amazing products from trusted sellers. Shop
              smarter, find better deals, and enjoy a simple shopping
              experience with EasyMart.
            </p>

            {/* Hero Buttons */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <button
                onClick={() => navigate("/search")}
                className="group flex items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#6086EC]"
              >
                Shop Now
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("categories")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-sm font-bold text-[#1F1A1B] transition hover:border-[#6086EC] hover:text-[#6086EC]"
              >
                Explore Categories
              </button>

            </div>

            {/* Small stats */}
            <div className="mt-10 flex flex-wrap gap-8">

              <div>
                <p className="text-2xl font-black">10K+</p>
                <p className="text-xs text-gray-500">Products</p>
              </div>

              <div>
                <p className="text-2xl font-black">500+</p>
                <p className="text-xs text-gray-500">Sellers</p>
              </div>

              <div>
                <p className="text-2xl font-black">20K+</p>
                <p className="text-xs text-gray-500">Happy Customers</p>
              </div>

            </div>

          </div>

          {/* Hero Visual */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-[#B0FF94]">

              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1000"
                alt="EasyMart shopping"
                className="h-full w-full object-cover mix-blend-multiply"
              />

              {/* Floating Offer */}
              <div className="absolute left-5 top-5 rounded-2xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F49CBB]/30">
                    <Zap size={20} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      Special Offer
                    </p>
                    <p className="font-black">
                      Up to 50% OFF
                    </p>
                  </div>

                </div>
              </div>

              {/* Floating Product */}
              <div className="absolute bottom-5 right-5 rounded-2xl bg-white p-4 shadow-xl">
                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#6086EC]/10">
                    <ShoppingBag size={21} />
                  </div>

                  <div>
                    <p className="text-xs text-gray-500">
                      New arrivals
                    </p>
                    <p className="font-bold">
                      Shop the latest
                    </p>
                  </div>

                </div>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CATEGORIES
      ====================================================== */}
      <section
        id="categories"
        className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8"
      >

        <div className="mb-7 flex items-end justify-between">

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
              Explore
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Shop by Category
            </h2>
          </div>

          <button
            onClick={() => navigate("/search")}
            className="hidden items-center gap-1 text-sm font-bold text-[#6086EC] sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </button>

        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                onClick={() =>
                  navigate(
                    `/search?q=${encodeURIComponent(category.name)}`
                  )
                }
                className="group rounded-2xl border border-gray-200 bg-white p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-lg"
              >

                <div
                  className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl ${category.color} transition group-hover:scale-110`}
                >
                  <Icon size={28} />
                </div>

                <p className="mt-4 text-sm font-bold">
                  {category.name}
                </p>

              </button>
            );
          })}

        </div>
      </section>


      {/* =====================================================
          FEATURED PRODUCTS
      ====================================================== */}
      <section className="bg-[#F7F8FA] py-14">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mb-8 flex items-end justify-between">

            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
                Handpicked for you
              </p>

              <h2 className="mt-1 text-2xl font-black sm:text-3xl">
                Featured Products
              </h2>
            </div>

            <button
              onClick={() => navigate("/search")}
              className="flex items-center gap-1 text-sm font-bold text-[#6086EC]"
            >
              View All
              <ArrowRight size={16} />
            </button>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}

          </div>

        </div>
      </section>


      {/* =====================================================
          DEALS BANNER
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-[2rem] bg-[#1F1A1B] px-6 py-10 sm:px-10 lg:px-14">

          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#B0FF94]/20 blur-2xl" />

          <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-[#6086EC]/30 blur-2xl" />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            <div>

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F49CBB] px-3 py-1 text-xs font-bold text-[#1F1A1B]">
                <Zap size={14} />
                LIMITED TIME
              </div>

              <h2 className="max-w-xl text-3xl font-black text-white sm:text-4xl">
                Big savings are waiting for you.
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-6 text-gray-400">
                Grab amazing products at incredible prices before
                the deals disappear.
              </p>

            </div>

            <button
              onClick={() => navigate("/search")}
              className="group flex shrink-0 items-center gap-2 rounded-xl bg-[#B0FF94] px-6 py-3.5 text-sm font-black text-[#1F1A1B] transition hover:bg-white"
            >
              Shop Deals
              <ArrowRight
                size={18}
                className="transition group-hover:translate-x-1"
              />
            </button>

          </div>

        </div>
      </section>


      {/* =====================================================
          DISCOUNT PRODUCTS
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">

        <div className="mb-8 flex items-end justify-between">

          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#F49CBB]">
              <Zap size={16} />
              Don't miss out
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Today's Deals
            </h2>
          </div>

          <button
            onClick={() => navigate("/search")}
            className="flex items-center gap-1 text-sm font-bold text-[#6086EC]"
          >
            View All
            <ArrowRight size={16} />
          </button>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {discountProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </section>


      {/* =====================================================
          WHY EASYMART
      ====================================================== */}
      <section className="bg-[#B0FF94]/20 py-14">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="mx-auto mb-10 max-w-xl text-center">

            <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
              Why EasyMart?
            </p>

            <h2 className="mt-2 text-2xl font-black sm:text-3xl">
              Shopping made simple
            </h2>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-white p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#6086EC]/10">
                <Truck size={26} />
              </div>

              <h3 className="mt-4 font-bold">
                Fast Delivery
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Get your favorite products delivered quickly
                and safely.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F49CBB]/20">
                <ShieldCheck size={26} />
              </div>

              <h3 className="mt-4 font-bold">
                Secure Payment
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Shop confidently with secure payment options.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#45DBEF]/20">
                <ShoppingBag size={26} />
              </div>

              <h3 className="mt-4 font-bold">
                Trusted Sellers
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Discover products from reliable marketplace sellers.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B0FF94]">
                <Headphones size={26} />
              </div>

              <h3 className="mt-4 font-bold">
                Customer Support
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                We're here to help whenever you need us.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          POPULAR PRODUCTS
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="mb-8 flex items-end justify-between">

          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
              Customer favorites
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              Popular Products
            </h2>
          </div>

          <button
            onClick={() => navigate("/search")}
            className="flex items-center gap-1 text-sm font-bold text-[#6086EC]"
          >
            View All
            <ArrowRight size={16} />
          </button>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {popularProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}

        </div>

      </section>


      {/* =====================================================
          SELLER CTA
      ====================================================== */}
      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">

        <div className="overflow-hidden rounded-[2rem] border border-gray-200 bg-white">

          <div className="grid items-center lg:grid-cols-2">

            <div className="p-8 sm:p-12">

              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F49CBB]/20">
                <ShoppingBag size={24} />
              </div>

              <h2 className="text-3xl font-black sm:text-4xl">
                Have something to sell?
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-6 text-gray-500">
                Join EasyMart as a seller and reach thousands of
                customers with your products.
              </p>

              <button className="mt-6 flex items-center gap-2 rounded-xl bg-[#1F1A1B] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#6086EC]">
                Become a Seller
                <ArrowUpRight size={17} />
              </button>

            </div>

            <div className="hidden h-full min-h-[300px] bg-[#F49CBB]/20 lg:block">
              <img
                src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1000"
                alt="Become a seller"
                className="h-full w-full object-cover"
              />
            </div>

          </div>

        </div>

      </section>


      <Footer />

    </div>
  );
}

export default CustomerHome;