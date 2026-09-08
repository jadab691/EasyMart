import { useContext, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle,
  CreditCard,
  Edit3,
  MapPin,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  User,
  WalletCards,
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
  // DISCOUNT DATA
  // =========================

  const appliedDiscount = directProduct
    ? 0
    : Number(location.state?.discount || 0);

  const appliedCoupon = directProduct
    ? ""
    : location.state?.coupon || "";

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
  // PRICE CALCULATION
  // =========================

  const subtotal = useMemo(() => {
    return checkoutItems.reduce(
      (total, item) =>
        total + Number(item.price) * item.quantity,
      0
    );
  }, [checkoutItems]);

  const discountAmount = useMemo(() => {
    return (subtotal * appliedDiscount) / 100;
  }, [subtotal, appliedDiscount]);

  const deliveryCharge = 0;

  const finalTotal = useMemo(() => {
    return subtotal - discountAmount + deliveryCharge;
  }, [subtotal, discountAmount, deliveryCharge]);

  const totalItems = checkoutItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // =========================
  // CHECKOUT STEP
  // =========================

  const [checkoutStep, setCheckoutStep] = useState(1);

  // =========================
  // CUSTOMER INFO
  // =========================

  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    phone: "",
    email: "",
  });

  // =========================
  // ADDRESS
  // =========================

  const [addresses, setAddresses] = useState([]);

  const [selectedAddressId, setSelectedAddressId] =
    useState(null);

  const [showAddressForm, setShowAddressForm] =
    useState(false);

  const [editingAddressId, setEditingAddressId] =
    useState(null);

  const [addressForm, setAddressForm] = useState({
    label: "Home",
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
  // FINAL CONFIRMATION
  // =========================

  const [showConfirmation, setShowConfirmation] =
    useState(false);

  const [orderPlaced, setOrderPlaced] =
    useState(false);

  const [orderNumber, setOrderNumber] =
    useState("");

  // =========================
  // CUSTOMER INPUT
  // =========================

  const handleCustomerChange = (e) => {
    const { name, value } = e.target;

    setCustomerInfo((previousInfo) => ({
      ...previousInfo,
      [name]: value,
    }));
  };

  // =========================
  // ADDRESS INPUT
  // =========================

  const handleAddressChange = (e) => {
    const { name, value } = e.target;

    setAddressForm((previousAddress) => ({
      ...previousAddress,
      [name]: value,
    }));
  };

  // =========================
  // ADD NEW ADDRESS
  // =========================

  const handleAddNewAddress = () => {
    setEditingAddressId(null);

    setAddressForm({
      label: "Home",
      address: "",
      city: "",
      postalCode: "",
    });

    setShowAddressForm(true);
  };

  // =========================
  // EDIT ADDRESS
  // =========================

  const handleEditAddress = (address) => {
    setEditingAddressId(address.id);

    setAddressForm({
      label: address.label,
      address: address.address,
      city: address.city,
      postalCode: address.postalCode,
    });

    setShowAddressForm(true);
  };

  // =========================
  // SAVE ADDRESS
  // =========================

  const handleSaveAddress = (e) => {
    e.preventDefault();

    if (
      !addressForm.address.trim() ||
      !addressForm.city.trim()
    ) {
      alert("Please enter your full address and city.");
      return;
    }

    if (editingAddressId) {
      setAddresses((previousAddresses) =>
        previousAddresses.map((address) =>
          address.id === editingAddressId
            ? {
                ...address,
                label: addressForm.label,
                address: addressForm.address,
                city: addressForm.city,
                postalCode: addressForm.postalCode,
              }
            : address
        )
      );

      setSelectedAddressId(editingAddressId);
    } else {
      const newAddress = {
        id: Date.now(),
        label: addressForm.label,
        address: addressForm.address,
        city: addressForm.city,
        postalCode: addressForm.postalCode,
      };

      setAddresses((previousAddresses) => [
        ...previousAddresses,
        newAddress,
      ]);

      setSelectedAddressId(newAddress.id);
    }

    setShowAddressForm(false);
    setEditingAddressId(null);

    setCheckoutStep(2);
  };

  // =========================
  // CANCEL ADDRESS FORM
  // =========================

  const handleCancelAddress = () => {
    setShowAddressForm(false);
    setEditingAddressId(null);

    setAddressForm({
      label: "Home",
      address: "",
      city: "",
      postalCode: "",
    });
  };

  // =========================
  // SELECTED ADDRESS
  // =========================

  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId
  );

  // =========================
  // REVIEW ORDER
  // =========================

  const handleReviewOrder = () => {
    if (checkoutItems.length === 0) {
      alert("Your cart is empty!");
      navigate("/cart");
      return;
    }

    if (
      !customerInfo.name.trim() ||
      !customerInfo.phone.trim() ||
      !customerInfo.email.trim()
    ) {
      alert("Please fill in your customer information.");
      return;
    }

    if (!selectedAddress) {
      alert("Please select or add a delivery address.");
      return;
    }

    if (!paymentMethod) {
      alert("Please select a payment method.");
      return;
    }

    // Step 4 active হবে
    setCheckoutStep(4);

    // Final confirmation show হবে
    setShowConfirmation(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // PLACE ORDER
  // =========================

  const handlePlaceOrder = () => {
    if (!selectedAddress) {
      alert("Please select a delivery address.");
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
        label: selectedAddress.label,
        address: selectedAddress.address,
        city: selectedAddress.city,
        postalCode: selectedAddress.postalCode,
      },

      paymentMethod: paymentMethod,

      items: checkoutItems.map((item) => ({
        id: item.id,
        name: item.name,
        image: item.image,
        price: Number(item.price),
        quantity: item.quantity,
      })),

      subtotal: subtotal,

      discountPercentage: appliedDiscount,

      discountAmount: discountAmount,

      couponCode: appliedCoupon,

      deliveryCharge: deliveryCharge,

      total: finalTotal,

      itemCount: totalItems,
    };

    addOrder(newOrder);

    // Cart থেকে checkout হলে cart clear হবে
    // Buy Now হলে cart change হবে না
    if (!directProduct) {
      clearCart();
    }

    setOrderNumber(generatedOrderNumber);

    setShowConfirmation(false);

    setOrderPlaced(true);

    setCheckoutStep(4);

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

      <Navbar />

      {/* =========================
          PAGE HEADER
      ========================= */}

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

        {/* =========================
            CHECKOUT PROGRESS
        ========================= */}

        <div className="mb-8 rounded-[24px] border border-gray-100 bg-white p-5 shadow-[0_8px_30px_rgba(31,26,27,0.05)] sm:p-6">

          <div className="flex items-center justify-between">

            {/* STEP 1 */}
            <div className="flex items-center gap-3">

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  checkoutStep >= 1
                    ? "bg-[#6086EC] text-white shadow-md shadow-[#6086EC]/20"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <User size={18} />
              </div>

              <div className="hidden sm:block">

                <p className="text-xs text-gray-400">
                  Step 1
                </p>

                <p
                  className={`text-sm font-bold ${
                    checkoutStep >= 1
                      ? "text-[#1F1A1B]"
                      : "text-gray-400"
                  }`}
                >
                  Information
                </p>

              </div>

            </div>

            {/* LINE */}
            <div
              className={`mx-3 h-px flex-1 ${
                checkoutStep >= 2
                  ? "bg-[#6086EC]"
                  : "bg-gray-200"
              }`}
            />

            {/* STEP 2 */}
            <div className="flex items-center gap-3">

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  checkoutStep >= 2
                    ? "bg-[#B0FF94] text-[#1F1A1B]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <MapPin size={18} />
              </div>

              <div className="hidden sm:block">

                <p className="text-xs text-gray-400">
                  Step 2
                </p>

                <p
                  className={`text-sm font-bold ${
                    checkoutStep >= 2
                      ? "text-[#1F1A1B]"
                      : "text-gray-400"
                  }`}
                >
                  Address
                </p>

              </div>

            </div>

            {/* LINE */}
            <div
              className={`mx-3 h-px flex-1 ${
                checkoutStep >= 3
                  ? "bg-[#6086EC]"
                  : "bg-gray-200"
              }`}
            />

            {/* STEP 3 */}
            <div className="flex items-center gap-3">

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${
                  checkoutStep >= 3
                    ? "bg-[#F49CBB] text-[#1F1A1B]"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <CreditCard size={18} />
              </div>

              <div className="hidden sm:block">

                <p className="text-xs text-gray-400">
                  Step 3
                </p>

                <p
                  className={`text-sm font-bold ${
                    checkoutStep >= 3
                      ? "text-[#1F1A1B]"
                      : "text-gray-400"
                  }`}
                >
                  Payment
                </p>

              </div>

            </div>

            {/* LINE */}
            <div
              className={`mx-3 h-px flex-1 ${
                checkoutStep >= 4
                  ? "bg-[#6086EC]"
                  : "bg-gray-200"
              }`}
            />

            {/* STEP 4 */}
            <div className="flex items-center gap-3">

              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
                  checkoutStep >= 4
                    ? "bg-[#6086EC] text-white shadow-md shadow-[#6086EC]/20"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                <CheckCircle size={18} />
              </div>

              <div className="hidden sm:block">

                <p className="text-xs text-gray-400">
                  Step 4
                </p>

                <p
                  className={`text-sm font-bold ${
                    checkoutStep >= 4
                      ? "text-[#1F1A1B]"
                      : "text-gray-400"
                  }`}
                >
                  Confirmation
                </p>

              </div>

            </div>

          </div>

        </div>

        <div className="grid items-start gap-7 lg:grid-cols-3">

          {/* =========================
              LEFT SIDE
          ========================= */}

          <div className="space-y-7 lg:col-span-2">

            {/* =========================
                CUSTOMER INFORMATION
            ========================= */}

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
                    onChange={handleCustomerChange}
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
                    onChange={handleCustomerChange}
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
                    onChange={handleCustomerChange}
                    placeholder="example@email.com"
                    className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm text-[#1F1A1B] outline-none transition placeholder:text-gray-400 focus:border-[#6086EC] focus:ring-4 focus:ring-[#6086EC]/10"
                  />

                </div>

              </div>

              {/* Continue to Address */}
              <button
                type="button"
                onClick={() => {
                  if (
                    !customerInfo.name.trim() ||
                    !customerInfo.phone.trim() ||
                    !customerInfo.email.trim()
                  ) {
                    alert(
                      "Please fill in all customer information."
                    );
                    return;
                  }

                  setCheckoutStep(2);

                  document
                    .getElementById("delivery-address")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });
                }}
                className="mt-6 rounded-xl bg-[#1F1A1B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
              >
                Continue
              </button>

            </section>

            {/* =========================
                DELIVERY ADDRESS
            ========================= */}

            <section
              id="delivery-address"
              className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8"
            >

              <div className="mb-7 flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B0FF94]/70 text-[#1F1A1B]">
                    <MapPin size={22} />
                  </div>

                  <div>

                    <h2 className="text-xl font-extrabold">
                      Select Delivery Address
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                      Choose where you want your order delivered.
                    </p>

                  </div>

                </div>

                <button
                  type="button"
                  onClick={handleAddNewAddress}
                  className="flex items-center gap-2 rounded-xl bg-[#1F1A1B] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#6086EC]"
                >
                  <Plus size={17} />

                  <span className="hidden sm:block">
                    Add New
                  </span>
                </button>

              </div>

              {addresses.length === 0 ? (

                <div className="rounded-2xl border border-dashed border-gray-300 bg-[#F8F9FB] p-7 text-center">

                  <MapPin
                    size={30}
                    className="mx-auto text-gray-400"
                  />

                  <h3 className="mt-3 font-bold text-gray-800">
                    No delivery address added
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Add an address to continue with your order.
                  </p>

                  <button
                    type="button"
                    onClick={handleAddNewAddress}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#6086EC] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#4A6FD1]"
                  >
                    <Plus size={17} />
                    Add New Address
                  </button>

                </div>

              ) : (

                <div className="space-y-3">

                  {addresses.map((address) => (

                    <div
                      key={address.id}
                      onClick={() =>
                        setSelectedAddressId(address.id)
                      }
                      className={`cursor-pointer rounded-2xl border p-5 transition ${
                        selectedAddressId === address.id
                          ? "border-[#6086EC] bg-[#6086EC]/5 shadow-sm"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex gap-4">

                          <div
                            className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                              selectedAddressId === address.id
                                ? "border-[#6086EC]"
                                : "border-gray-300"
                            }`}
                          >

                            {selectedAddressId === address.id && (
                              <span className="h-2.5 w-2.5 rounded-full bg-[#6086EC]" />
                            )}

                          </div>

                          <div>

                            <div className="flex flex-wrap items-center gap-2">

                              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600">
                                {address.label}
                              </span>

                              {selectedAddressId === address.id && (
                                <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-600">
                                  Selected
                                </span>
                              )}

                            </div>

                            <p className="mt-3 font-semibold text-gray-800">
                              {address.address}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                              {address.city}
                              {address.postalCode
                                ? ` - ${address.postalCode}`
                                : ""}
                            </p>

                          </div>

                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEditAddress(address);
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-gray-400 transition hover:bg-gray-100 hover:text-[#6086EC]"
                        >
                          <Edit3 size={17} />
                        </button>

                      </div>

                    </div>

                  ))}

                </div>

              )}

              {/* Add / Edit Address Form */}
              {showAddressForm && (

                <form
                  onSubmit={handleSaveAddress}
                  className="mt-5 rounded-2xl border border-[#6086EC]/20 bg-[#F8F9FB] p-5"
                >

                  <div className="mb-5 flex items-center justify-between">

                    <div>

                      <h3 className="font-extrabold">
                        {editingAddressId
                          ? "Edit Address"
                          : "Add New Address"}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        Enter your delivery details below.
                      </p>

                    </div>

                    <button
                      type="button"
                      onClick={handleCancelAddress}
                      className="text-sm font-semibold text-gray-500 hover:text-gray-800"
                    >
                      Cancel
                    </button>

                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">

                    {/* Label */}
                    <div>

                      <label className="mb-2 block text-sm font-bold">
                        Address Label
                      </label>

                      <select
                        name="label"
                        value={addressForm.label}
                        onChange={handleAddressChange}
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#1F1A1B] outline-none focus:border-[#6086EC]"
                      >

                        <option value="Home">
                          Home
                        </option>

                        <option value="Office">
                          Office
                        </option>

                        <option value="Other">
                          Other
                        </option>

                      </select>

                    </div>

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
                        value={addressForm.city}
                        onChange={handleAddressChange}
                        placeholder="Sylhet"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400 focus:border-[#6086EC]"
                      />

                    </div>

                    {/* Address */}
                    <div className="sm:col-span-2">

                      <label className="mb-2 block text-sm font-bold">
                        Full Address
                        <span className="text-red-500">
                          {" "}*
                        </span>
                      </label>

                      <textarea
                        name="address"
                        value={addressForm.address}
                        onChange={handleAddressChange}
                        rows="3"
                        placeholder="House/Road, Area, Street..."
                        className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400 focus:border-[#6086EC]"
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
                        value={addressForm.postalCode}
                        onChange={handleAddressChange}
                        placeholder="3100"
                        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#1F1A1B] outline-none placeholder:text-gray-400 focus:border-[#6086EC]"
                      />

                    </div>

                  </div>

                  <button
                    type="submit"
                    className="mt-5 rounded-xl bg-[#1F1A1B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
                  >
                    {editingAddressId
                      ? "Update Address"
                      : "Save Address"}
                  </button>

                </form>

              )}

              {/* Continue to Payment */}
              {selectedAddress && !showAddressForm && (
                <button
                  type="button"
                  onClick={() => {
                    setCheckoutStep(3);

                    document
                      .getElementById("payment-method")
                      ?.scrollIntoView({
                        behavior: "smooth",
                      });
                  }}
                  className="mt-6 rounded-xl bg-[#1F1A1B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#6086EC]"
                >
                  Continue to Payment
                </button>
              )}

            </section>

            {/* =========================
                DELIVERY INFORMATION
            ========================= */}

            <section className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8">

              <div className="mb-6 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B0FF94]/70">
                  <Truck size={22} />
                </div>

                <div>

                  <h2 className="text-xl font-extrabold">
                    Delivery Information
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Delivery details for your order.
                  </p>

                </div>

              </div>

              <div className="grid gap-4 sm:grid-cols-3">

                <div className="rounded-2xl bg-[#F8F9FB] p-4">

                  <Truck
                    size={19}
                    className="text-[#6086EC]"
                  />

                  <p className="mt-3 text-sm font-bold">
                    Standard Delivery
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    3–5 business days
                  </p>

                </div>

                <div className="rounded-2xl bg-[#F8F9FB] p-4">

                  <ShieldCheck
                    size={19}
                    className="text-green-500"
                  />

                  <p className="mt-3 text-sm font-bold">
                    Safe Delivery
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Secure order handling
                  </p>

                </div>

                <div className="rounded-2xl bg-[#F8F9FB] p-4">

                  <Package
                    size={19}
                    className="text-[#1F1A1B]"
                  />

                  <p className="mt-3 text-sm font-bold">
                    Delivery Charge
                  </p>

                  <p className="mt-1 text-xs font-bold text-green-600">
                    FREE
                  </p>

                </div>

              </div>

            </section>

            {/* =========================
                PAYMENT METHOD
            ========================= */}

            <section
              id="payment-method"
              className="rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_10px_35px_rgba(31,26,27,0.05)] sm:p-8"
            >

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
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setCheckoutStep(3);
                    }}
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

                {/* bKash */}
                <label
                  className={`flex cursor-pointer items-center gap-4 rounded-2xl border p-5 transition ${
                    paymentMethod === "bKash"
                      ? "border-[#6086EC] bg-[#6086EC]/5 shadow-sm"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bKash"
                    checked={paymentMethod === "bKash"}
                    onChange={(e) => {
                      setPaymentMethod(e.target.value);
                      setCheckoutStep(3);
                    }}
                    className="h-4 w-4 accent-[#6086EC]"
                  />

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6086EC]/10">
                    <WalletCards
                      size={20}
                      className="text-[#6086EC]"
                    />
                  </div>

                  <div>

                    <p className="font-bold">
                      bKash
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Mobile payment option.
                    </p>

                  </div>

                </label>

              </div>

              {/* Review Order */}
              <button
                type="button"
                onClick={handleReviewOrder}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#1F1A1B] px-5 py-4 font-extrabold text-white shadow-lg shadow-[#1F1A1B]/10 transition hover:-translate-y-0.5 hover:bg-black"
              >
                <CheckCircle size={20} />
                Review Order
              </button>

            </section>

          </div>

          {/* =========================
              RIGHT SIDE
          ========================= */}

          <aside className="lg:col-span-1">

            <div className="sticky top-24 rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_15px_45px_rgba(31,26,27,0.07)] sm:p-7">

              {/* Summary Header */}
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

              {/* Product List */}
              <div className="mt-7 max-h-72 space-y-4 overflow-y-auto pr-1">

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

              <div className="my-6 border-t border-gray-100" />

              {/* Coupon */}
              <div className="rounded-2xl bg-[#F8F9FB] p-4">

                <p className="text-sm font-bold text-gray-800">
                  Applied Coupon
                </p>

                {appliedCoupon && appliedDiscount > 0 ? (

                  <div className="mt-3 flex items-center justify-between gap-3">

                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase text-green-600">
                      {appliedCoupon}
                    </span>

                    <span className="text-sm font-bold text-green-600">
                      {appliedDiscount}% OFF
                    </span>

                  </div>

                ) : (

                  <p className="mt-2 text-xs text-gray-500">
                    No coupon applied.
                  </p>

                )}

              </div>

              {/* Price */}
              <div className="mt-5 space-y-4">

                <div className="flex items-center justify-between text-sm">

                  <span className="text-gray-500">
                    Subtotal
                  </span>

                  <span className="font-bold">
                    ৳{subtotal.toLocaleString()}
                  </span>

                </div>

                {appliedDiscount > 0 && (

                  <div className="flex items-center justify-between text-sm">

                    <span className="text-green-600">
                      Discount ({appliedDiscount}%)
                    </span>

                    <span className="font-bold text-green-600">
                      -৳{discountAmount.toLocaleString()}
                    </span>

                  </div>

                )}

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
                    ৳{finalTotal.toLocaleString()}
                  </p>

                </div>

              </div>

              {/* Selected Address */}
              {selectedAddress && (

                <div className="mt-5 rounded-2xl bg-[#F8F9FB] p-4">

                  <div className="flex items-center gap-2">

                    <MapPin
                      size={16}
                      className="text-[#6086EC]"
                    />

                    <p className="text-sm font-bold">
                      Deliver to
                    </p>

                  </div>

                  <p className="mt-2 text-sm font-semibold">
                    {selectedAddress.address}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {selectedAddress.city}
                    {selectedAddress.postalCode
                      ? ` - ${selectedAddress.postalCode}`
                      : ""}
                  </p>

                </div>

              )}

              {/* Payment */}
              <div className="mt-5 rounded-2xl bg-[#F8F9FB] p-4">

                <div className="flex items-center gap-2">

                  <CreditCard
                    size={16}
                    className="text-[#6086EC]"
                  />

                  <p className="text-sm font-bold">
                    Payment
                  </p>

                </div>

                <p className="mt-2 text-sm font-semibold text-gray-700">
                  {paymentMethod}
                </p>

              </div>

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

            </div>

          </aside>

        </div>

        {/* =========================
            FINAL ORDER CONFIRMATION
        ========================= */}

        {showConfirmation && (

          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 py-6 backdrop-blur-sm">

            <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[30px] border border-gray-100 bg-white p-6 shadow-2xl sm:p-8">

              {/* Header */}
              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#B0FF94]">
                  <CheckCircle size={27} />
                </div>

                <div>

                  <p className="text-sm font-bold uppercase tracking-[0.15em] text-[#6086EC]">
                    Final Order Confirmation
                  </p>

                  <h2 className="mt-1 text-2xl font-extrabold">
                    Review Your Order
                  </h2>

                </div>

              </div>

              {/* Customer Information */}
              <div className="mt-7 rounded-2xl bg-[#F8F9FB] p-5">

                <h3 className="font-extrabold">
                  Customer Information
                </h3>

                <div className="mt-3 space-y-1 text-sm text-gray-600">

                  <p>
                    <span className="font-bold text-gray-800">
                      Name:
                    </span>{" "}
                    {customerInfo.name}
                  </p>

                  <p>
                    <span className="font-bold text-gray-800">
                      Phone:
                    </span>{" "}
                    {customerInfo.phone}
                  </p>

                  <p>
                    <span className="font-bold text-gray-800">
                      Email:
                    </span>{" "}
                    {customerInfo.email}
                  </p>

                </div>

              </div>

              {/* Address */}
              <div className="mt-4 rounded-2xl bg-[#F8F9FB] p-5">

                <h3 className="font-extrabold">
                  Delivery Address
                </h3>

                <div className="mt-3 flex items-start gap-3">

                  <MapPin
                    size={18}
                    className="mt-0.5 shrink-0 text-[#6086EC]"
                  />

                  <div>

                    <p className="text-sm font-semibold text-gray-800">
                      {selectedAddress.label}
                    </p>

                    <p className="mt-1 text-sm font-semibold text-gray-800">
                      {selectedAddress.address}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {selectedAddress.city}
                      {selectedAddress.postalCode
                        ? ` - ${selectedAddress.postalCode}`
                        : ""}
                    </p>

                  </div>

                </div>

              </div>

              {/* Payment */}
              <div className="mt-4 rounded-2xl bg-[#F8F9FB] p-5">

                <h3 className="font-extrabold">
                  Payment Method
                </h3>

                <p className="mt-2 text-sm font-semibold text-[#6086EC]">
                  {paymentMethod}
                </p>

              </div>

              {/* Delivery */}
              <div className="mt-4 rounded-2xl bg-[#F8F9FB] p-5">

                <h3 className="font-extrabold">
                  Delivery Information
                </h3>

                <div className="mt-3 flex items-center justify-between text-sm">

                  <span className="text-gray-500">
                    Standard Delivery
                  </span>

                  <span className="font-semibold">
                    3–5 business days
                  </span>

                </div>

                <div className="mt-2 flex items-center justify-between text-sm">

                  <span className="text-gray-500">
                    Delivery Charge
                  </span>

                  <span className="font-bold text-green-600">
                    FREE
                  </span>

                </div>

              </div>

              {/* Order Total */}
              <div className="mt-4 rounded-2xl border border-gray-100 p-5">

                <h3 className="font-extrabold">
                  Order Total
                </h3>

                <div className="mt-4 space-y-3 text-sm">

                  <div className="flex justify-between">

                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span className="font-bold">
                      ৳{subtotal.toLocaleString()}
                    </span>

                  </div>

                  {appliedDiscount > 0 && (

                    <div className="flex justify-between">

                      <span className="text-green-600">
                        Discount ({appliedDiscount}%)
                      </span>

                      <span className="font-bold text-green-600">
                        -৳{discountAmount.toLocaleString()}
                      </span>

                    </div>

                  )}

                  {appliedCoupon && appliedDiscount > 0 && (

                    <div className="flex justify-between">

                      <span className="text-gray-500">
                        Coupon
                      </span>

                      <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold uppercase text-green-600">
                        {appliedCoupon}
                      </span>

                    </div>

                  )}

                  <div className="flex justify-between">

                    <span className="text-gray-500">
                      Delivery
                    </span>

                    <span className="font-bold text-green-600">
                      FREE
                    </span>

                  </div>

                  <div className="border-t pt-4">

                    <div className="flex items-center justify-between">

                      <span className="text-lg font-extrabold">
                        Total
                      </span>

                      <span className="text-2xl font-extrabold text-[#6086EC]">
                        ৳{finalTotal.toLocaleString()}
                      </span>

                    </div>

                  </div>

                </div>

              </div>

              {/* Confirmation Buttons */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                <button
                  type="button"
                  onClick={() => {
                    setShowConfirmation(false);
                    setCheckoutStep(3);
                  }}
                  className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3.5 font-bold text-[#1F1A1B] transition hover:bg-gray-50"
                >
                  Back to Edit
                </button>

                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#6086EC] px-5 py-3.5 font-bold text-white transition hover:bg-[#4A6FD1]"
                >
                  <CheckCircle size={19} />
                  Place Order
                </button>

              </div>

            </div>

          </div>

        )}

      </main>

      <Footer />

    </div>
  );
}

export default Checkout;