import { useContext, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  CreditCard,
  MapPin,
  Package,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../Context/CartContext";

function Checkout() {
  const navigate = useNavigate();
  const location = useLocation();

  const {
    cartItems,
    addOrder,
    clearCart,
  } = useContext(CartContext);

  // =========================
  // BUY NOW DATA
  // =========================

  const directProduct = location.state?.product || null;
  const directQuantity = location.state?.quantity || 1;

  // =========================
  // CHECKOUT ITEMS
  // =========================

  const checkoutItems = useMemo(() => {
    if (directProduct) {
      return [
        {
          ...directProduct,
          quantity: directQuantity,
        },
      ];
    }

    return cartItems;
  }, [directProduct, directQuantity, cartItems]);

  // =========================
  // TOTAL
  // =========================

  const checkoutTotal = useMemo(() => {
    return checkoutItems.reduce(
      (total, item) =>
        total + Number(item.price) * item.quantity,
      0
    );
  }, [checkoutItems]);

  const totalItems = checkoutItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // =========================
  // CUSTOMER INFO
  // =========================

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // =========================
  // PAYMENT
  // =========================

  const [paymentMethod, setPaymentMethod] =
    useState("Cash on Delivery");

  // =========================
  // ORDER SUCCESS
  // =========================

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState("");

  // =========================
  // INPUT CHANGE
  // =========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setCustomerInfo((previousInfo) => ({
      ...previousInfo,
      [name]: value,
    }));
  };

  // =========================
  // PLACE ORDER
  // =========================

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (checkoutItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    if (
      !customerInfo.name.trim() ||
      !customerInfo.phone.trim() ||
      !customerInfo.email.trim() ||
      !customerInfo.address.trim() ||
      !customerInfo.city.trim()
    ) {
      alert("Please fill in all required information.");
      return;
    }

    const generatedOrderNumber =
      "ORD-" + Date.now().toString().slice(-8);

    const newOrder = {
      id: generatedOrderNumber,
      orderNumber: generatedOrderNumber,

      date: new Date().toISOString().split("T")[0],

      status: "Pending",

      customer: {
        name: customerInfo.name,
        phone: customerInfo.phone,
        email: customerInfo.email,
      },

      shippingAddress: {
        address: customerInfo.address,
        city: customerInfo.city,
        postalCode: customerInfo.postalCode,
      },

      paymentMethod: paymentMethod,

      items: checkoutItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: item.quantity,
      })),

      total: checkoutTotal,

      itemCount: totalItems,
    };

    addOrder(newOrder);

    // Cart থেকে checkout হলে cart clear হবে
    // Buy Now হলে cart touch করবে না
    if (!directProduct) {
      clearCart();
    }

    setOrderNumber(generatedOrderNumber);
    setOrderPlaced(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // EMPTY CART
  // =========================

  if (checkoutItems.length === 0 && !orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
        <Navbar />

        <main className="mx-auto flex min-h-[65vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="w-full max-w-lg rounded-[28px] border border-gray-100 bg-white p-10 text-center shadow-[0_20px_60px_rgba(31,26,27,0.08)]">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#B0FF94]/40">
              <ShoppingBag
                size={38}
                className="text-[#1F1A1B]"
              />
            </div>

            <h1 className="mt-6 text-3xl font-extrabold">
              Your Cart is Empty
            </h1>

            <p className="mt-3 leading-6 text-gray-500">
              Add some products to your cart before
              proceeding to checkout.
            </p>

            <button
              onClick={() => navigate("/customer-home")}
              className="mt-7 rounded-xl bg-[#1F1A1B] px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-black"
            >
              Continue Shopping
            </button>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // =========================
  // SUCCESS PAGE
  // =========================

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
        <Navbar />

        <main className="mx-auto flex min-h-[70vh] max-w-4xl items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="w-full rounded-[32px] border border-gray-100 bg-white p-8 text-center shadow-[0_25px_70px_rgba(31,26,27,0.08)] sm:p-14">

            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#B0FF94]">
              <CheckCircle
                size={50}
                className="text-[#1F1A1B]"
              />
            </div>

            <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-[#6086EC]">
              Order Confirmed
            </p>

            <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Order Placed Successfully!
            </h1>

            <p className="mx-auto mt-4 max-w-lg leading-7 text-gray-500">
              Thank you for shopping with EasyMart.
              Your order has been successfully received
              and is currently being processed.
            </p>

            <div className="mx-auto mt-8 max-w-md rounded-2xl border border-gray-100 bg-[#F8F9FB] p-6">
              <p className="text-sm text-gray-500">
                Order Number
              </p>

              <p className="mt-1 text-2xl font-extrabold text-[#6086EC]">
                {orderNumber}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-gray-200 pt-4">
                <span className="text-sm text-gray-500">
                  Status
                </span>

                <span className="rounded-full bg-orange-50 px-3 py-1 text-sm font-bold text-orange-600">
                  Pending
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                onClick={() =>
                  navigate("/customer-orders")
                }
                className="rounded-xl bg-[#6086EC] px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-[#4A6FD1]"
              >
                View My Orders
              </button>

              <button
                onClick={() =>
                  navigate("/customer-home")
                }
                className="rounded-xl border border-gray-200 bg-white px-7 py-3.5 font-bold transition hover:bg-gray-50"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  // =========================
  // CHECKOUT PAGE
  // =========================

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">

      {/* Navbar */}
      <Navbar />

      {/* Page Header */}
      <section className="border-b border-gray-100 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-5 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#1F1A1B]"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-[0.18em] text-[#6086EC]">
                Secure Checkout
              </p>

              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Checkout
              </h1>

              <p className="mt-2 text-gray-500">
                Complete your information and place your order.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-gray-500">
              <ShieldCheck
                size={19}
                className="text-green-500"
              />
              Secure & Protected
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">

        {/* Checkout Progress */}
        <div className="mb-8 rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgba(31,26,27,0.05)] sm:p-6">
          <div className="flex items-center justify-between">

            {/* Step 1 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#6086EC] text-white shadow-md shadow-[#6086EC]/20">
                <User size={18} />
              </div>

              <div className="hidden sm:block">
                <p className="text-xs text-gray-400">
                  Step 1
                </p>

                <p className="text-sm font-bold">
                  Information
                </p>
              </div>
            </div>

            <div className="mx-3 h-px flex-1 bg-gray-200" />

            {/* Step 2 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B0FF94] text-[#1F1A1B]">
                <MapPin size={18} />
              </div>

              <div className="hidden sm:block">
                <p className="text-xs text-gray-400">
                  Step 2
                </p>

                <p className="text-sm font-bold">
                  Delivery
                </p>
              </div>
            </div>

            <div className="mx-3 h-px flex-1 bg-gray-200" />

            {/* Step 3 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F49CBB]/40 text-[#1F1A1B]">
                <CreditCard size={18} />
              </div>

              <div className="hidden sm:block">
                <p className="text-xs text-gray-400">
                  Step 3
                </p>

                <p className="text-sm font-bold">
                  Payment
                </p>
              </div>
            </div>

            <div className="mx-3 h-px flex-1 bg-gray-200" />

            {/* Step 4 */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                <CheckCircle size={18} />
              </div>

              <div className="hidden sm:block">
                <p className="text-xs text-gray-400">
                  Step 4
                </p>

                <p className="text-sm font-bold text-gray-400">
                  Confirmation
                </p>
              </div>
            </div>

          </div>
        </div>

        <form onSubmit={handlePlaceOrder}>

          <div className="grid items-start gap-7 lg:grid-cols-3">

            {/* =========================
                LEFT SIDE
            ========================= */}

            <div className="space-y-7 lg:col-span-2">

              {/* Customer Information */}
              <section className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6086EC]/10 text-[#6086EC]">
                    <User size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold">
                      Customer Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Enter your contact information.
                    </p>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">

                  {/* Name */}
                  <div>
                    <label className="mb-2 block text-sm font-bold">
                      Full Name
                      <span className="text-red-500">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={customerInfo.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="mb-2 block text-sm font-bold">
                      Phone Number
                      <span className="text-red-500">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="tel"
                      name="phone"
                      value={customerInfo.phone}
                      onChange={handleChange}
                      placeholder="01XXXXXXXXX"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />
                  </div>

                  {/* Email */}
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-sm font-bold">
                      Email Address
                      <span className="text-red-500">
                        {" "}*
                      </span>
                    </label>

                    <input
                      type="email"
                      name="email"
                      value={customerInfo.email}
                      onChange={handleChange}
                      placeholder="example@email.com"
                      className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />
                  </div>

                </div>
              </section>

              {/* Delivery Address */}
              <section className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B0FF94]/70 text-[#1F1A1B]">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold">
                      Delivery Address
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Where should we deliver your order?
                    </p>
                  </div>
                </div>

                <div className="space-y-5">

                  {/* Address */}
                  <div>
                    <label className="mb-2 block text-sm font-bold">
                      Full Address
                      <span className="text-red-500">
                        {" "}*
                      </span>
                    </label>

                    <textarea
                      name="address"
                      value={customerInfo.address}
                      onChange={handleChange}
                      placeholder="House/Road, Area, Street..."
                      rows="3"
                      className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                    />
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">

                    {/* City */}
                    <div>
                      <label className="mb-2 block text-sm font-bold">
                        City
                        <span className="text-red-500">
                          {" "}*
                        </span>
                      </label>

                      <input
                        type="text"
                        name="city"
                        value={customerInfo.city}
                        onChange={handleChange}
                        placeholder="Dhaka"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                      />
                    </div>

                    {/* Postal */}
                    <div>
                      <label className="mb-2 block text-sm font-bold">
                        Postal Code
                      </label>

                      <input
                        type="text"
                        name="postalCode"
                        value={customerInfo.postalCode}
                        onChange={handleChange}
                        placeholder="1200"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                      />
                    </div>

                  </div>

                </div>
              </section>

              {/* Payment */}
              <section className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F49CBB]/30 text-[#1F1A1B]">
                    <CreditCard size={22} />
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold">
                      Payment Method
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Choose your preferred payment method.
                    </p>
                  </div>
                </div>

                <div className="space-y-3">

                  {/* Cash on Delivery */}
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                      paymentMethod === "Cash on Delivery"
                        ? "border-[#6086EC] bg-[#6086EC]/5 shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={
                        paymentMethod === "Cash on Delivery"
                      }
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="h-4 w-4 accent-[#6086EC]"
                    />

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#B0FF94]/60">
                      <Truck size={20} />
                    </div>

                    <div>
                      <p className="font-bold">
                        Cash on Delivery
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </label>

                  {/* Card */}
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                      paymentMethod === "Card"
                        ? "border-[#6086EC] bg-[#6086EC]/5 shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Card"
                      checked={
                        paymentMethod === "Card"
                      }
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="h-4 w-4 accent-[#6086EC]"
                    />

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6086EC]/10">
                      <CreditCard
                        size={20}
                        className="text-[#6086EC]"
                      />
                    </div>

                    <div>
                      <p className="font-bold">
                        Credit / Debit Card
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        Card payment integration can be added later.
                      </p>
                    </div>
                  </label>

                  {/* Mobile Banking */}
                  <label
                    className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                      paymentMethod === "Mobile Banking"
                        ? "border-[#6086EC] bg-[#6086EC]/5 shadow-sm"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Mobile Banking"
                      checked={
                        paymentMethod === "Mobile Banking"
                      }
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      className="h-4 w-4 accent-[#6086EC]"
                    />

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F49CBB]/30">
                      <CreditCard size={20} />
                    </div>

                    <div>
                      <p className="font-bold">
                        Mobile Banking
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        bKash / Nagad integration can be added later.
                      </p>
                    </div>
                  </label>

                </div>
              </section>
            </div>

            {/* =========================
                RIGHT SIDE
            ========================= */}

            <aside className="lg:col-span-1">
              <div className="sticky top-24 rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_15px_45px_rgba(31,26,27,0.07)] sm:p-7">

                {/* Summary Header */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B0FF94]">
                      <Package size={22} />
                    </div>

                    <div>
                      <h2 className="text-xl font-extrabold">
                        Order Summary
                      </h2>

                      <p className="text-sm text-gray-500">
                        {totalItems} item
                        {totalItems !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Product List */}
                <div className="mt-7 max-h-80 space-y-4 overflow-y-auto pr-1">

                  {checkoutItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-3"
                    >
                      <div className="relative shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-20 w-20 rounded-2xl border border-gray-100 object-cover"
                        />

                        <span className="absolute -right-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#1F1A1B] px-1.5 text-xs font-bold text-white">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="line-clamp-2 text-sm font-bold leading-5">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          ৳ {Number(item.price).toLocaleString()} ×{" "}
                          {item.quantity}
                        </p>

                        <p className="mt-1.5 font-extrabold text-[#6086EC]">
                          ৳
                          {(
                            Number(item.price) *
                            item.quantity
                          ).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}

                </div>

                {/* Divider */}
                <div className="my-6 border-t border-gray-100" />

                {/* Price */}
                <div className="space-y-4">

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-bold">
                      ৳{checkoutTotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">
                      Delivery
                    </span>

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
                      FREE
                    </span>
                  </div>

                </div>

                {/* Total */}
                <div className="mt-5 border-t border-gray-100 pt-5">
                  <div className="flex items-end justify-between">

                    <div>
                      <p className="text-sm text-gray-500">
                        Total Amount
                      </p>

                      <p className="mt-1 text-lg font-extrabold">
                        Payable
                      </p>
                    </div>

                    <p className="text-3xl font-extrabold text-[#6086EC]">
                      ৳{checkoutTotal.toLocaleString()}
                    </p>

                  </div>
                </div>

                {/* Place Order */}
                <button
                  type="submit"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1F1A1B] px-5 py-4 font-extrabold text-white shadow-lg shadow-[#1F1A1B]/10 transition hover:-translate-y-0.5 hover:bg-black active:translate-y-0"
                >
                  <CheckCircle size={20} />
                  Place Order
                </button>

                {/* Security */}
                <div className="mt-5 flex items-start gap-3 rounded-2xl bg-[#F7F8FA] p-4">
                  <ShieldCheck
                    size={20}
                    className="mt-0.5 shrink-0 text-green-500"
                  />

                  <p className="text-xs leading-5 text-gray-500">
                    Your information is secure and will
                    only be used to process your order.
                  </p>
                </div>

                <p className="mt-4 text-center text-xs leading-5 text-gray-400">
                  By placing this order, you agree to
                  our terms and conditions.
                </p>

              </div>
            </aside>

          </div>
        </form>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

export default Checkout;