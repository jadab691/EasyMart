import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  MapPin,
  MessageCircle,
  Package,
  Star,
  Users,
} from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function StoreDetails() {
  const navigate = useNavigate();
  const { storeId } = useParams();

  const store = {
    id: storeId,
    name: "Tech World",
    logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500",
    rating: 4.8,
    reviews: 342,
    products: 48,
    followers: 1250,
    location: "Sylhet, Bangladesh",
    description:
      "Tech World is a trusted EasyMart store offering quality electronics, gadgets, accessories, and smart devices at affordable prices.",
    joined: "August 2025",
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1F1A1B]">
      <Navbar />

      {/* Header */}
      <div className="border-b bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#6086EC]"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </div>
      </div>

      {/* Store Header */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col gap-7 md:flex-row md:items-center">

            <img
              src={store.logo}
              alt={store.name}
              className="h-28 w-28 rounded-3xl object-cover shadow-lg"
            />

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-3xl font-extrabold">
                  {store.name}
                </h1>

                <BadgeCheck
                  size={25}
                  className="fill-[#6086EC] text-white"
                />
              </div>

              <p className="mt-2 flex items-center gap-2 text-gray-500">
                <MapPin size={17} />
                {store.location}
              </p>

              <div className="mt-4 flex flex-wrap gap-5 text-sm">
                <div className="flex items-center gap-2">
                  <Star
                    size={17}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <b>{store.rating}</b>
                  <span className="text-gray-500">
                    ({store.reviews} reviews)
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Package size={17} />
                  <b>{store.products}</b>
                  <span className="text-gray-500">
                    Products
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Users size={17} />
                  <b>{store.followers}</b>
                  <span className="text-gray-500">
                    Followers
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() =>
                  navigate(`/store/${store.id}/chat`)
                }
                className="flex items-center gap-2 rounded-xl bg-[#1F1A1B] px-5 py-3 font-bold text-white transition hover:bg-black"
              >
                <MessageCircle size={18} />
                Chat with Seller
              </button>

              <button className="rounded-xl border border-gray-200 bg-white px-5 py-3 font-bold transition hover:bg-gray-50">
                Follow
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-6">

          <button
            onClick={() => navigate(`/store/${store.id}`)}
            className="border-b-2 border-[#6086EC] px-4 py-4 text-sm font-bold text-[#6086EC]"
          >
            Store Details
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/products`)
            }
            className="px-4 py-4 text-sm font-semibold text-gray-500 hover:text-[#6086EC]"
          >
            Products
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/discounts`)
            }
            className="px-4 py-4 text-sm font-semibold text-gray-500 hover:text-[#6086EC]"
          >
            Discounts
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/reviews`)
            }
            className="px-4 py-4 text-sm font-semibold text-gray-500 hover:text-[#6086EC]"
          >
            Reviews
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/chat`)
            }
            className="px-4 py-4 text-sm font-semibold text-gray-500 hover:text-[#6086EC]"
          >
            Chat
          </button>

        </div>
      </section>

      {/* About Store */}
      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="grid gap-7 md:grid-cols-2">

          <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold">
              About This Store
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              {store.description}
            </p>

            <div className="mt-6 space-y-3 text-sm">
              <p>
                <b>Store Location:</b>{" "}
                {store.location}
              </p>

              <p>
                <b>Member Since:</b>{" "}
                {store.joined}
              </p>

              <p>
                <b>Products:</b>{" "}
                {store.products}
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">
            <h2 className="text-2xl font-extrabold">
              Store Performance
            </h2>

            <div className="mt-6 space-y-5">

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Store Rating</span>
                  <b>{store.rating}/5</b>
                </div>

                <div className="h-3 rounded-full bg-gray-100">
                  <div className="h-3 w-[96%] rounded-full bg-[#6086EC]" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Customer Satisfaction</span>
                  <b>95%</b>
                </div>

                <div className="h-3 rounded-full bg-gray-100">
                  <div className="h-3 w-[95%] rounded-full bg-[#B0FF94]" />
                </div>
              </div>

              <div>
                <div className="mb-2 flex justify-between text-sm">
                  <span>Response Rate</span>
                  <b>98%</b>
                </div>

                <div className="h-3 rounded-full bg-gray-100">
                  <div className="h-3 w-[98%] rounded-full bg-[#F49CBB]" />
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Quick Actions */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">

          <button
            onClick={() =>
              navigate(`/store/${store.id}/products`)
            }
            className="rounded-2xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <Package className="text-[#6086EC]" />
            <h3 className="mt-4 font-extrabold">
              View Products
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Browse all store products
            </p>
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/discounts`)
            }
            className="rounded-2xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <Star className="text-yellow-500" />
            <h3 className="mt-4 font-extrabold">
              Store Discounts
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Check current offers
            </p>
          </button>

          <button
            onClick={() =>
              navigate(`/store/${store.id}/chat`)
            }
            className="rounded-2xl bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <MessageCircle className="text-[#1F1A1B]" />
            <h3 className="mt-4 font-extrabold">
              Chat with Seller
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              Ask about products
            </p>
          </button>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default StoreDetails;