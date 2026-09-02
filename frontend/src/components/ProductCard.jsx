import { Heart, ShoppingCart, Star, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useContext } from "react";

import { CartContext } from "../Context/CartContext.jsx";
import { WishlistContext } from "../Context/WishlistContext.jsx";

export default function ProductCard({
  id = 1,
  name = "Wireless Headphones",
  image = "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
  price = 2500,
  oldPrice = 3200,
  rating = 4.8,
  reviews = 120,
  discount = 22,
}) {
  const [liked, setLiked] = useState(false);

  const { addToCart } = useContext(CartContext);

  // Added Wishlist Context
  const { addToWishlist, removeWishlist } =
    useContext(WishlistContext);

  const handleAddToCart = () => {
    const product = {
      id,
      name,
      image,
      price,
      oldPrice,
      rating,
      reviews,
      discount,
    };

    addToCart(product);

    alert("Product added to cart!");
  };

  // Added Wishlist Function
  const handleWishlist = () => {
    const product = {
      id,
      name,
      image,
      price,
      oldPrice,
      rating,
      reviews,
      discount,
    };

    if (!liked) {
      addToWishlist(product);
      setLiked(true);
      alert("Added to Wishlist!");
    } else {
      removeWishlist(id);
      setLiked(false);
    }
  };

  return (
    <div className="group relative w-full overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">

        <Link to={`/product/${id}`}>
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        {/* Discount Badge */}
        {discount > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-[#F49CBB] px-3 py-1 text-xs font-bold text-[#1F1A1B]">
            -{discount}%
          </span>
        )}

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition ${
            liked
              ? "text-[#F49CBB]"
              : "text-gray-600 hover:text-[#F49CBB]"
          }`}
        >
          <Heart
            size={18}
            fill={liked ? "currentColor" : "none"}
          />
        </button>

        {/* Quick View */}
        <Link
          to={`/product/${id}`}
          className="absolute bottom-3 right-3 flex h-9 w-9 translate-y-12 items-center justify-center rounded-full bg-white text-[#1F1A1B] opacity-0 shadow-md transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-[#B0FF94]"
        >
          <ArrowUpRight size={18} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="p-4">

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="line-clamp-2 min-h-[42px] text-sm font-semibold text-[#1F1A1B] transition hover:text-[#6086EC]">
            {name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="mt-2 flex items-center gap-1.5">
          <div className="flex items-center gap-1">
            <Star
              size={15}
              fill="currentColor"
              className="text-[#F49CBB]"
            />

            <span className="text-sm font-semibold text-[#1F1A1B]">
              {rating}
            </span>
          </div>

          <span className="text-xs text-gray-400">
            ({reviews} reviews)
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-lg font-extrabold text-[#1F1A1B]">
            ৳{price.toLocaleString()}
          </span>

          {oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ৳{oldPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add To Cart */}
        <button
          onClick={handleAddToCart}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6086EC]"
        >
          <ShoppingCart size={17} />
          Add to Cart
        </button>

      </div>
    </div>
  );
}