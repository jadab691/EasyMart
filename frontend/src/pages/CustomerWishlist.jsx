import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

import { WishlistContext } from "../Context/WishlistContext";
import { CartContext } from "../Context/CartContext";

function CustomerWishlist() {
  const { wishlistItems, removeWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      name: item.name,
      title: item.name,
      image: item.image,
      price: item.price,
    });

    alert("Product Added To Cart!");
  };

  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">
      <Navbar />

      {/* Wishlist Section */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#6086EC]">
              Saved Items
            </p>

            <h2 className="mt-1 text-2xl font-black sm:text-3xl">
              My Wishlist
            </h2>
          </div>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {wishlistItems.map((item) => (
              <div
                key={item.id}
                className="relative bg-white rounded-xl shadow-md hover:shadow-lg transition"
              >

                {/* Product Image */}
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.name || item.title}
                    className="w-full h-64 object-cover rounded-t-xl"
                  />
                </Link>

                {/* Product Info */}
                <div className="p-4">

                  <Link to={`/product/${item.id}`}>
                    <h3 className="font-semibold text-lg">
                      {item.name || item.title}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2">
                    <p className="text-lg font-bold">
                      ৳{Number(item.price).toLocaleString()}
                    </p>
                  </div>

                </div>

                {/* Actions */}
                <div className="flex justify-between px-4 pb-4">

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center justify-center gap-2 w-full bg-[#1F1A1B] text-white font-medium py-2 rounded-lg hover:bg-[#2C2C2C] transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4 5h12.8M7 13l1.4 5m0 0a1 1 0 11-2 0m2 0a1 1 0 102 0m8.6 0a1 1 0 11-2 0m2 0a1 1 0 102 0"
                      />
                    </svg>

                    Add to Cart
                  </button>

                  <button
                    onClick={() => removeWishlist(item.id)}
                    className="ml-2 px-3 py-2 bg-[#F87171] text-white rounded-lg text-sm hover:bg-[#d17b7b] transition"
                  >
                    Remove
                  </button>

                </div>
              </div>
            ))}

          </div>
        ) : (

          <div className="text-center py-20">

            <p className="text-lg font-semibold">
              Your wishlist is empty 💔
            </p>

            <p className="text-sm text-gray-500">
              Browse products and add them to your wishlist.
            </p>

          </div>

        )}

      </section>

      <Footer />
    </div>
  );
}

export default CustomerWishlist;