import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

function SearchResults() {
  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("q") || "";

  const products = [
    {
      id: 1,
      name: "Wireless Noise Cancelling Headphones",
      category: "Electronics",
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
      category: "Electronics",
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
      category: "Fashion",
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
      category: "Fashion",
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700",
      price: 1800,
      oldPrice: 2300,
      rating: 4.6,
      reviews: 76,
      discount: 22,
    },
    {
      id: 5,
      name: "Classic Leather Watch",
      category: "Fashion",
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
      category: "Fashion",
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
      category: "Home & Living",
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
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
      price: 1650,
      oldPrice: 2200,
      rating: 4.6,
      reviews: 91,
      discount: 25,
    },
    {
      id: 9,
      name: "Premium Running Shoes",
      category: "Sports",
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
      category: "Phones",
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
      category: "Fashion",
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
      category: "Electronics",
      image:
        "https://images.unsplash.com/photo-1599669454699-248893623440?w=700",
      price: 3500,
      oldPrice: 4300,
      rating: 4.8,
      reviews: 267,
      discount: 19,
    },
  ];

  const filteredProducts = products.filter((product) => {
    const query = searchQuery.toLowerCase().trim();

    if (!query) {
      return true;
    }

    return (
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query)
    );
  });

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">

      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
            Search
          </p>

          <h1 className="mt-2 text-3xl font-black sm:text-4xl">
            Search Results
          </h1>

          {searchQuery && (
            <p className="mt-2 text-gray-500">
              Results for{" "}
              <span className="font-bold text-[#1F1A1B]">
                "{searchQuery}"
              </span>
            </p>
          )}
        </div>

        {/* Results */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-gray-200 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B0FF94] text-2xl">
              🔍
            </div>

            <h2 className="mt-5 text-2xl font-black">
              No products found
            </h2>

            <p className="mt-2 text-gray-500">
              We couldn't find any product matching "{searchQuery}".
            </p>

            <Link
              to="/customer-home"
              className="mt-6 inline-flex rounded-xl bg-[#1F1A1B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
            >
              Back to Home
            </Link>

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
}

export default SearchResults;