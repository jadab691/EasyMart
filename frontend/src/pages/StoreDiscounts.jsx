import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, BadgePercent, Clock } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function StoreDiscounts() {
  const navigate = useNavigate();
  const { storeId } = useParams();

  const discounts = [
    {
      id: 1,
      name: "Wireless Noise Cancelling Headphones",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",
      price: 2500,
      oldPrice: 3200,
      discount: 22,
    },
    {
      id: 2,
      name: "Premium Smart Watch Series 8",
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",
      price: 4500,
      oldPrice: 5800,
      discount: 22,
    },
    {
      id: 8,
      name: "Portable Bluetooth Speaker",
      image:
        "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=700",
      price: 1650,
      oldPrice: 2200,
      discount: 25,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">

        <button
          onClick={() =>
            navigate(`/store/${storeId}`)
          }
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#6086EC]"
        >
          <ArrowLeft size={18} />
          Back to Store
        </button>

        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F49CBB]/30">
              <BadgePercent />
            </div>

            <div>
              <h1 className="text-3xl font-extrabold">
                Store Discounts
              </h1>

              <p className="mt-1 text-gray-500">
                Special offers from Tech World.
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {discounts.map((product) => (
            <div
              key={product.id}
              className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-60 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#1F1A1B] px-4 py-2 text-sm font-extrabold text-white">
                  -{product.discount}%
                </span>
              </div>

              <div className="p-6">
                <h2 className="text-lg font-extrabold">
                  {product.name}
                </h2>

                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-extrabold text-[#6086EC]">
                    ৳{product.price.toLocaleString()}
                  </span>

                  <span className="text-gray-400 line-through">
                    ৳{product.oldPrice.toLocaleString()}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <Clock size={16} />
                  Limited time offer
                </div>

                <button
                  onClick={() =>
                    navigate(`/product/${product.id}`)
                  }
                  className="mt-5 w-full rounded-xl bg-[#1F1A1B] py-3 font-bold text-white transition hover:bg-[#6086EC]"
                >
                  View Deal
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

export default StoreDiscounts;