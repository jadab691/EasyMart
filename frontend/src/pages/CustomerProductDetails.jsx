import React, { useContext, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaStar } from "react-icons/fa";
import { useParams, useNavigate } from "react-router-dom";

import { CartContext } from "../Context/CartContext";

function CustomerProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart } = useContext(CartContext);

  const [quantity, setQuantity] = useState(1);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [review, setReview] = useState("");

  // তোমার CustomerHome.jsx এর existing 12 products
  const products = [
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
      description:
        "Premium wireless noise cancelling headphones designed for clear sound, comfortable listening, and everyday use.",
      category: "Electronics",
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
      description:
        "A premium smart watch with a stylish design suitable for everyday activities, fitness, and smart features.",
      category: "Electronics",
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
      description:
        "Clean and minimal white sneakers designed for casual outfits, everyday walking, and comfortable styling.",
      category: "Fashion",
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
      description:
        "A modern everyday backpack with a practical design for carrying your daily essentials.",
      category: "Fashion",
    },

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
      description:
        "A classic leather watch combining a timeless design with a stylish look for everyday wear.",
      category: "Fashion",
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
      description:
        "Premium stylish sunglasses designed to complement your everyday fashion and outdoor look.",
      category: "Fashion",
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
      description:
        "A modern desk lamp with a simple design that works well for study spaces, offices, and bedrooms.",
      category: "Home & Living",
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
      description:
        "A portable Bluetooth speaker designed for convenient wireless music listening at home or outdoors.",
      category: "Electronics",
    },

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
      description:
        "Premium running shoes designed for active lifestyles, running sessions, and comfortable everyday movement.",
      category: "Sports",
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
      description:
        "A modern smartphone with a stylish design suitable for communication, entertainment, photography, and everyday tasks.",
      category: "Phones",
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
      description:
        "A stylish casual backpack designed for everyday use, travel, study, and carrying personal essentials.",
      category: "Fashion",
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
      description:
        "A wireless gaming headset designed to provide an immersive audio experience for gaming and entertainment.",
      category: "Electronics",
    },
  ];

  // URL id অনুযায়ী product বের করা
  const product = products.find(
    (item) => item.id === Number(id)
  );

  // Store information
  const store = {
    id: "tech-world",
    name: "Tech World",
    rating: 4.8,
    location: "Sylhet, Bangladesh",
  };

  // যদি ভুল product ID হয়
  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />

        <div className="flex min-h-[60vh] items-center justify-center">
          <h1 className="text-2xl font-bold text-[#1F1A1B]">
            Product not found
          </h1>
        </div>

        <Footer />
      </div>
    );
  }

  const handleQuantityChange = (type) => {
    if (type === "increase") {
      setQuantity(quantity + 1);
    }

    if (type === "decrease" && quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    alert("Product added to cart!");
  };

  // ==============================
  // BUY NOW
  // ==============================
  const handleBuyNow = () => {
    navigate("/checkout", {
      state: {
        product: product,
        quantity: quantity,
      },
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (rating === 0) {
      alert("Please give a rating first.");
      return;
    }

    alert(
      `Thanks for rating ${rating} stars and reviewing: "${review}"`
    );

    setRating(0);
    setReview("");
  };

  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">

      <Navbar />

      {/* Product Section */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 lg:grid-cols-2">

        {/* Left: Product Image */}
        <div className="flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="h-96 w-96 rounded-xl object-cover shadow-lg"
          />
        </div>

        {/* Right: Product Info */}
        <div>

          <span className="mb-3 inline-block rounded-full bg-[#B0FF94] px-4 py-1 text-sm font-semibold">
            {product.category}
          </span>

          <h1 className="mb-4 text-3xl font-bold">
            {product.name}
          </h1>

          <p className="mb-6 text-gray-600">
            {product.description}
          </p>

          {/* Rating */}
          <div className="mb-6 flex items-center gap-2">

            <div className="flex text-yellow-500">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>

            <span className="font-semibold">
              {product.rating}
            </span>

            <span className="text-sm text-gray-500">
              ({product.reviews} reviews)
            </span>

          </div>

          {/* Price */}
          <div className="mb-6 flex items-center gap-4">

            <p className="text-2xl font-bold">
              ৳ {product.price.toLocaleString()}
            </p>

            <p className="text-gray-400 line-through">
              ৳ {product.oldPrice.toLocaleString()}
            </p>

            <span className="font-semibold text-[#6086EC]">
              -{product.discount}%
            </span>

          </div>

          {/* Quantity */}
          <div className="mb-6 flex items-center gap-3">

            <p className="font-medium">
              Quantity:
            </p>

            <div className="flex items-center rounded-lg border px-3 py-1">

              <button
                onClick={() =>
                  handleQuantityChange("decrease")
                }
                className="px-2 text-lg font-bold text-gray-600 hover:text-[#6086EC]"
              >
                −
              </button>

              <span className="px-3">
                {quantity}
              </span>

              <button
                onClick={() =>
                  handleQuantityChange("increase")
                }
                className="px-2 text-lg font-bold text-gray-600 hover:text-[#6086EC]"
              >
                +
              </button>

            </div>

          </div>

          {/* Product Details */}
          <div className="mb-6 rounded-lg border bg-gray-50 p-5">

            <h2 className="mb-3 text-lg font-semibold">
              Product Details
            </h2>

            <div className="space-y-2 text-sm text-gray-600">

              <p>
                <span className="font-semibold text-gray-800">
                  Product:
                </span>{" "}
                {product.name}
              </p>

              <p>
                <span className="font-semibold text-gray-800">
                  Category:
                </span>{" "}
                {product.category}
              </p>

              <p>
                <span className="font-semibold text-gray-800">
                  Rating:
                </span>{" "}
                {product.rating}/5
              </p>

              <p>
                <span className="font-semibold text-gray-800">
                  Reviews:
                </span>{" "}
                {product.reviews}
              </p>

              <p>
                <span className="font-semibold text-gray-800">
                  Discount:
                </span>{" "}
                {product.discount}%
              </p>

            </div>

          </div>

          {/* Store / Seller */}
          <div className="mb-6 rounded-lg border bg-white p-5 shadow-sm">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  Sold by
                </p>

                <h2 className="text-xl font-bold text-[#1F1A1B]">
                  {store.name}
                </h2>

                <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-gray-600">

                  <span className="flex items-center gap-1">
                    <FaStar className="text-yellow-500" />
                    {store.rating}
                  </span>

                  <span>•</span>

                  <span>
                    {store.location}
                  </span>

                </div>

              </div>

              <div className="flex gap-3">

                <button
                  onClick={() =>
                    navigate(`/store/${store.id}`)
                  }
                  className="rounded-lg bg-[#6086EC] px-4 py-2 font-semibold text-white transition hover:bg-[#4A6FD1]"
                >
                  View Store
                </button>

                <button
                  onClick={() =>
                    navigate(`/store/${store.id}/chat`)
                  }
                  className="rounded-lg border border-[#1F1A1B] px-4 py-2 font-semibold text-[#1F1A1B] transition hover:bg-[#1F1A1B] hover:text-white"
                >
                  Chat with Seller
                </button>

              </div>

            </div>

          </div>

          {/* Buttons */}
          <div className="flex gap-4">

            <button
              onClick={handleAddToCart}
              className="w-full rounded-lg bg-[#1F1A1B] py-3 text-white transition hover:bg-[#2C2C2C]"
            >
              Add to Cart
            </button>

            <button
              onClick={handleBuyNow}
              className="w-full rounded-lg bg-[#6086EC] py-3 text-white transition hover:bg-[#4A6FD1]"
            >
              Buy Now
            </button>

          </div>

        </div>

      </section>

      {/* Rating & Review Section */}
      <section className="mx-auto max-w-7xl border-t px-6 py-10">

        <h2 className="mb-6 text-2xl font-bold">
          Give Your Rating & Review
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          {/* Star Rating */}
          <div className="flex gap-2">

            {[...Array(5)].map((_, i) => {

              const ratingValue = i + 1;

              return (
                <FaStar
                  key={i}
                  size={28}
                  className={`cursor-pointer ${
                    ratingValue <= (hover || rating)
                      ? "text-yellow-500"
                      : "text-gray-300"
                  }`}
                  onClick={() =>
                    setRating(ratingValue)
                  }
                  onMouseEnter={() =>
                    setHover(ratingValue)
                  }
                  onMouseLeave={() =>
                    setHover(0)
                  }
                />
              );

            })}

          </div>

          {/* Review */}
          <textarea
            value={review}
            onChange={(e) =>
              setReview(e.target.value)
            }
            placeholder="Write your review here..."
            className="w-full rounded-lg border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-[#6086EC]"
            rows="4"
          />

          <button
            type="submit"
            className="rounded-lg bg-[#1F1A1B] px-6 py-3 text-white transition hover:bg-[#2C2C2C]"
          >
            Submit Review
          </button>

        </form>

      </section>

      <Footer />

    </div>
  );
}

export default CustomerProductDetails;