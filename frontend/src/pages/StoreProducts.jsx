import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BadgeCheck, ShoppingCart } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function StoreProducts() {
  const navigate = useNavigate();
  const { storeId } = useParams();

  const products = [
    {
      id: 1,
      name: "Wireless Noise Cancelling Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      price: 2500,
      oldPrice: 3200,
      rating: 4.8,
    },
    {
      id: 2,
      name: "Premium Smart Watch Series 8",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      price: 4500,
      oldPrice: 5800,
      rating: 4.7,
    },
    {
      id: 8,
      name: "Portable Bluetooth Speaker",
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
      price: 1650,
      oldPrice: 2200,
      rating: 4.6,
    },
    {
      id: 10,
      name: "Modern Smartphone",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=700",
      price: 18500,
      oldPrice: 21000,
      rating: 4.8,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">

        {/* Back to Store */}
        <button
          onClick={() => navigate(`/store/${storeId}`)}
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-[#6086EC]"
        >
          <ArrowLeft size={18} />
          Back to Store
        </button>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2">

            <h1 className="text-3xl font-extrabold text-[#1F1A1B]">
              Tech World Products
            </h1>

            <BadgeCheck
              size={23}
              className="fill-[#6086EC] text-white"
            />

          </div>

          <p className="mt-2 text-gray-500">
            Explore products from this store.
          </p>
        </div>

        {/* Products */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Product Image */}
              <img
                src={product.image}
                alt={product.name}
                className="h-52 w-full object-cover"
              />

              {/* Product Info */}
              <div className="p-5">

                <h2 className="min-h-[48px] line-clamp-2 font-bold text-[#1F1A1B]">
                  {product.name}
                </h2>

                {/* Price */}
                <div className="mt-3 flex items-center gap-2">

                  <span className="text-xl font-extrabold text-[#6086EC]">
                    ৳{product.price.toLocaleString()}
                  </span>

                  <span className="text-sm text-gray-400 line-through">
                    ৳{product.oldPrice.toLocaleString()}
                  </span>

                </div>

                {/* Rating */}
                <p className="mt-2 text-sm font-medium text-yellow-500">
                  ★ {product.rating}
                </p>

                {/* View Product Button */}
                <button
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] py-3 font-bold text-white transition hover:bg-[#6086EC]"
                >
                  <ShoppingCart size={18} />
                  View Product
                </button>

              </div>

            </div>
          ))}

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default StoreProducts;