import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../Context/CartContext.jsx";
import Navbar from "../components/Navbar.jsx";

export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  const subtotal = Number(cartTotal);

  const discountAmount = (subtotal * discount) / 100;

  const finalTotal = subtotal - discountAmount;

  const handleApplyDiscount = () => {
    const code = coupon.trim().toUpperCase();

    if (!code) {
      setCouponMessage("Please enter a discount code.");
      setDiscount(0);
      return;
    }

    if (code === "EASY10") {
      setDiscount(10);
      setCouponMessage("10% discount applied successfully!");
      return;
    }

    if (code === "SAVE20") {
      setDiscount(20);
      setCouponMessage("20% discount applied successfully!");
      return;
    }

    setDiscount(0);
    setCouponMessage("Invalid discount code.");
  };

  const handleProceedToCheckout = () => {
    navigate("/checkout", {
      state: {
        discount,
        discountAmount,
        subtotal,
        finalTotal,
        coupon,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 text-[#1F1A1B]">

      {/* Navbar */}
      <Navbar />

      <div className="px-6 py-10">

        <div className="mx-auto max-w-5xl">

          {/* Back to Home */}
          <button
            onClick={() => navigate("/customer-home")}
            className="mb-5 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow transition hover:bg-gray-200"
          >
            ← Back to Home
          </button>

          <h1 className="mb-8 text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          {cartItems.length === 0 ? (

            <div className="rounded-2xl bg-white p-10 text-center shadow">

              <h2 className="text-2xl font-semibold text-gray-800">
                Your Cart is Empty
              </h2>

              <p className="mt-2 text-gray-500">
                Add some products to your cart.
              </p>

              {/* Continue Shopping */}
              <button
                onClick={() => navigate("/customer-home")}
                className="mt-6 rounded-xl bg-[#1F1A1B] px-6 py-3 font-semibold text-white transition hover:bg-[#6086EC]"
              >
                Continue Shopping
              </button>

            </div>

          ) : (

            <div className="space-y-4">

              {/* =========================
                  Cart Products
              ========================= */}
              {cartItems.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow"
                >

                  {/* Product Image */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-24 w-24 rounded-xl object-cover"
                  />

                  {/* Product Info */}
                  <div className="flex-1">

                    <h3 className="text-lg font-bold text-gray-900">
                      {item.name}
                    </h3>

                    <p className="mt-1 text-gray-600">
                      ৳{Number(item.price).toLocaleString()}
                    </p>

                    {/* Update Quantity */}
                    <div className="mt-3 flex items-center gap-3">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        className="h-8 w-8 rounded-lg bg-gray-200 font-bold text-gray-800 transition hover:bg-gray-300"
                      >
                        -
                      </button>

                      <span className="min-w-[20px] text-center font-semibold text-gray-800">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="h-8 w-8 rounded-lg bg-gray-200 font-bold text-gray-800 transition hover:bg-gray-300"
                      >
                        +
                      </button>

                    </div>

                  </div>

                  {/* Remove Product */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white transition hover:bg-red-600"
                  >
                    Remove
                  </button>

                </div>

              ))}

              {/* =========================
                  Order Summary
              ========================= */}
              <div className="rounded-2xl bg-white p-6 shadow">

                <h2 className="mb-5 text-xl font-bold text-gray-900">
                  Order Summary
                </h2>

                {/* Subtotal */}
                <div className="flex items-center justify-between border-b pb-3">
                  <span className="text-gray-600">
                    Subtotal
                  </span>

                  <span className="font-semibold text-gray-900">
                    ৳{subtotal.toLocaleString()}
                  </span>
                </div>

                {/* =========================
                    Apply Discount
                ========================= */}
                <div className="border-b py-5">

                  <h3 className="mb-3 font-semibold text-gray-800">
                    Apply Discount
                  </h3>

                  <div className="flex flex-col gap-3 sm:flex-row">

                    <input
                      type="text"
                      value={coupon}
                      onChange={(e) => {
                        setCoupon(e.target.value);
                        setCouponMessage("");
                      }}
                      placeholder="Enter coupon code"
                      className="flex-1 rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-2 focus:ring-[#6086EC]/20"
                    />

                    <button
                      onClick={handleApplyDiscount}
                      className="rounded-xl bg-[#1F1A1B] px-6 py-3 font-semibold text-white transition hover:bg-[#6086EC]"
                    >
                      Apply
                    </button>

                  </div>

                  {/* Coupon Message */}
                  {couponMessage && (
                    <p
                      className={`mt-2 text-sm font-medium ${
                        discount > 0
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {couponMessage}
                    </p>
                  )}

                  {/* Available Codes */}
                  <p className="mt-3 text-xs text-gray-400">
                    Try: EASY10 or SAVE20
                  </p>

                </div>

                {/* Discount */}
                {discount > 0 && (
                  <div className="flex items-center justify-between border-b py-4">
                    <span className="text-green-600">
                      Discount ({discount}%)
                    </span>

                    <span className="font-semibold text-green-600">
                      -৳{discountAmount.toLocaleString()}
                    </span>
                  </div>
                )}

                {/* Final Total */}
                <div className="mt-5 flex items-center justify-between">

                  <span className="text-xl font-bold text-gray-900">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-[#1F1A1B]">
                    ৳{finalTotal.toLocaleString()}
                  </span>

                </div>

                {/* =========================
                    Proceed to Checkout
                ========================= */}
                <button
                  onClick={handleProceedToCheckout}
                  className="mt-5 w-full rounded-xl bg-[#1F1A1B] py-3 font-semibold text-white transition hover:bg-[#6086EC]"
                >
                  Proceed to Checkout
                </button>

              </div>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}