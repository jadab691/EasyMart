import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function AboutUs() {
  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">
      <Navbar />

      {/* About Us Hero */}
      <section className="bg-[#F8F9FA] px-6 py-16">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="text-4xl font-black sm:text-5xl">
            About <span className="text-[#6086EC]">EasyMart</span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-gray-600 leading-7">
            Your trusted online marketplace. Discover amazing products
            from trusted sellers, all in one place.
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:items-center">

          <div>
            <h2 className="text-3xl font-bold">
              Welcome to EasyMart
            </h2>

            <p className="mt-5 leading-7 text-gray-600">
              EasyMart is a trusted online marketplace designed to make
              shopping simple, convenient, and reliable. We bring a variety
              of products together in one place so customers can easily
              discover and purchase the products they need.
            </p>

            <p className="mt-4 leading-7 text-gray-600">
              Our goal is to provide a smooth and user-friendly shopping
              experience with quality products, affordable prices, and
              convenient services.
            </p>
          </div>

          <div className="rounded-2xl bg-[#B0FF94] p-8">
            <h2 className="text-2xl font-bold">
              Our Mission
            </h2>

            <p className="mt-4 leading-7 text-[#1F1A1B]">
              Our mission is to make online shopping easy, affordable,
              and accessible for everyone. We continuously work to improve
              our platform and provide customers with a better shopping
              experience.
            </p>
          </div>

        </div>
      </section>

      {/* What We Offer */}
      <section className="bg-[#F8F9FA] px-6 py-14">
        <div className="mx-auto max-w-7xl">

          <h2 className="text-center text-3xl font-bold">
            What We Offer
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">

            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">🛍️</div>
              <h3 className="mt-3 font-bold">Wide Range</h3>
              <p className="mt-2 text-sm text-gray-500">
                A variety of products in one place.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">💰</div>
              <h3 className="mt-3 font-bold">Affordable Prices</h3>
              <p className="mt-2 text-sm text-gray-500">
                Competitive prices for our customers.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">🔒</div>
              <h3 className="mt-3 font-bold">Secure Shopping</h3>
              <p className="mt-2 text-sm text-gray-500">
                A safe and reliable shopping experience.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">🚚</div>
              <h3 className="mt-3 font-bold">Easy Delivery</h3>
              <p className="mt-2 text-sm text-gray-500">
                Convenient order and delivery service.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <div className="text-3xl">📦</div>
              <h3 className="mt-3 font-bold">Order Tracking</h3>
              <p className="mt-2 text-sm text-gray-500">
                Easily keep track of your orders.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-14">

        <div className="rounded-2xl border border-gray-200 p-8">

          <h2 className="text-3xl font-bold">
            Why Choose EasyMart?
          </h2>

          <p className="mt-5 max-w-3xl leading-7 text-gray-600">
            At EasyMart, we focus on trust, convenience, quality, and
            customer satisfaction. Whether you're looking for electronics,
            fashion items, home products, or everyday essentials, EasyMart
            aims to make your shopping journey easier.
          </p>

          <div className="mt-8 rounded-xl bg-[#1F1A1B] p-6 text-center text-white">
            <p className="text-xl font-bold">
              EasyMart — Your trusted online marketplace.
            </p>
          </div>

        </div>

      </section>

      <Footer />
    </div>
  );
}

export default AboutUs;