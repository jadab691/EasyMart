import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BadgeCheck,
  Send,
  User,
  MoreVertical,
  ShieldCheck,
} from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function ChatWithSeller() {
  const navigate = useNavigate();
  const { storeId } = useParams();

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "seller",
      text: "Hello! Welcome to Tech World. How can I help you?",
    },
  ]);

  const handleSend = (e) => {
    e.preventDefault();

    if (!message.trim()) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        sender: "customer",
        text: message.trim(),
      },
    ]);

    setMessage("");
  };

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#1F1A1B]">
      <Navbar />

      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:py-8">

        {/* Back to Store */}
        <button
          onClick={() => navigate(`/store/${storeId}`)}
          className="mb-4 flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-[#6086EC]"
        >
          <ArrowLeft size={17} />
          Back to Store
        </button>

        {/* Chat Container */}
        <div className="mx-auto overflow-hidden rounded-[24px] border border-gray-200/80 bg-white shadow-[0_15px_50px_rgba(31,26,27,0.08)]">

          {/* =========================
              Chat Header
          ========================= */}
          <div className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4">

            <div className="flex items-center gap-3">

              {/* Seller Avatar */}
              <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B0FF94]">
                <User
                  size={21}
                  strokeWidth={2.2}
                  className="text-[#1F1A1B]"
                />

                <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-white bg-green-500" />
              </div>

              {/* Seller Info */}
              <div>
                <div className="flex items-center gap-1.5">
                  <h1 className="text-[15px] font-extrabold tracking-tight text-[#1F1A1B]">
                    Tech World
                  </h1>

                  <BadgeCheck
                    size={16}
                    className="fill-[#6086EC] text-white"
                  />
                </div>

                <div className="mt-0.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-500" />

                  <p className="text-xs font-medium text-green-600">
                    Online
                  </p>
                </div>
              </div>

            </div>

            {/* Header Actions */}
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-400 transition hover:bg-gray-100 hover:text-[#1F1A1B]"
            >
              <MoreVertical size={18} />
            </button>

          </div>

          {/* =========================
              Seller Trust Bar
          ========================= */}
          <div className="flex items-center gap-2 border-b border-gray-100 bg-[#FCFCFD] px-5 py-2.5">
            <ShieldCheck
              size={15}
              className="text-[#6086EC]"
            />

            <p className="text-xs font-medium text-gray-500">
              Safe and secure conversation with verified seller
            </p>
          </div>

          {/* =========================
              Messages
          ========================= */}
          <div className="h-[360px] space-y-4 overflow-y-auto bg-[#F8F9FB] px-5 py-5">

            {/* Date Label */}
            <div className="flex justify-center">
              <span className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-gray-400 shadow-sm">
                Today
              </span>
            </div>

            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.sender === "customer"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div className="max-w-[75%]">

                  {/* Seller Label */}
                  {item.sender === "seller" && (
                    <p className="mb-1 ml-1 text-[11px] font-semibold text-gray-400">
                      Tech World
                    </p>
                  )}

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                      item.sender === "customer"
                        ? "rounded-br-md bg-[#6086EC] text-white shadow-sm"
                        : "rounded-bl-md border border-gray-100 bg-white text-[#1F1A1B] shadow-[0_3px_12px_rgba(0,0,0,0.05)]"
                    }`}
                  >
                    {item.text}
                  </div>

                  {/* Message Time */}
                  <p
                    className={`mt-1 text-[10px] text-gray-400 ${
                      item.sender === "customer"
                        ? "text-right"
                        : "text-left"
                    }`}
                  >
                    Just now
                  </p>

                </div>
              </div>
            ))}

          </div>

          {/* =========================
              Message Input
          ========================= */}
          <form
            onSubmit={handleSend}
            className="border-t border-gray-100 bg-white p-3.5 sm:p-4"
          >
            <div className="flex items-center gap-2 rounded-2xl border border-gray-200 bg-[#FAFBFC] p-1.5 transition focus-within:border-[#6086EC] focus-within:ring-4 focus-within:ring-[#6086EC]/10">

              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm font-medium text-[#1F1A1B] outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                className="flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#1F1A1B] px-4 font-bold text-white transition hover:bg-[#6086EC] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={17} />

                <span className="hidden sm:block">
                  Send
                </span>
              </button>

            </div>

            <p className="mt-2 px-1 text-[10px] text-gray-400">
              Please do not share passwords, OTPs, or sensitive information.
            </p>
          </form>

        </div>

      </main>

      <Footer />
    </div>
  );
}

export default ChatWithSeller;