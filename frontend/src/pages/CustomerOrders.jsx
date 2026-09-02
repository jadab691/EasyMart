import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function CustomerOrders() {
  // Example static orders — later you’ll fetch from MongoDB/Express backend
  const orders = [
    {
      id: "ORD-1001",
      status: "Pending",
      date: "2026-08-20",
      total: 2500,
      items: 2,
    },
    {
      id: "ORD-1002",
      status: "Shipped",
      date: "2026-08-22",
      total: 1800,
      items: 1,
    },
    {
      id: "ORD-1003",
      status: "Delivered",
      date: "2026-08-25",
      total: 3200,
      items: 3,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-[#1F1A1B]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-black mb-8">My Orders</h2>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                {/* Order Info */}
                <div>
                  <p className="font-bold text-lg">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-500">
                    Date: {order.date} • {order.items} items
                  </p>
                  <p className="mt-1 text-sm">
                    Status:{" "}
                    <span
                      className={`font-semibold ${
                        order.status === "Delivered"
                          ? "text-green-600"
                          : order.status === "Shipped"
                          ? "text-blue-600"
                          : "text-yellow-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </p>
                </div>

                {/* Order Actions */}
                <div className="flex gap-3">
                  <button className="rounded-xl bg-[#1F1A1B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#6086EC]">
                    View Details
                  </button>
                  <button className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-semibold text-[#1F1A1B] transition hover:border-[#6086EC] hover:text-[#6086EC]">
                    Track Order
                  </button>
                </div>
              </div>

              {/* Order Total */}
              <div className="mt-4 text-right">
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-xl font-bold">৳{order.total}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default CustomerOrders;