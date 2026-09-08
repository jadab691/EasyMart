import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Star } from "lucide-react";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function StoreReviews() {
  const navigate = useNavigate();
  const { storeId } = useParams();

  const reviews = [
    {
      name: "Rahim Ahmed",
      rating: 5,
      date: "2 days ago",
      text: "Excellent product quality and very fast delivery. Highly recommended.",
    },
    {
      name: "Sadia Islam",
      rating: 5,
      date: "1 week ago",
      text: "The seller was very helpful and the product was exactly as described.",
    },
    {
      name: "Tanvir Hasan",
      rating: 4,
      date: "2 weeks ago",
      text: "Good quality product. Delivery was also on time.",
    },
    {
      name: "Nusrat Jahan",
      rating: 5,
      date: "1 month ago",
      text: "Great shopping experience. I will definitely buy again.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FA]">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">

        <button
          onClick={() =>
            navigate(`/store/${storeId}`)
          }
          className="mb-6 flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#6086EC]"
        >
          <ArrowLeft size={18} />
          Back to Store
        </button>

        <div className="rounded-3xl border border-gray-100 bg-white p-7 shadow-sm">

          <h1 className="text-3xl font-extrabold">
            Store Reviews
          </h1>

          <div className="mt-7 flex flex-col gap-8 rounded-2xl bg-[#F7F8FA] p-6 sm:flex-row sm:items-center">

            <div className="text-center">
              <p className="text-5xl font-extrabold">
                4.8
              </p>

              <div className="mt-2 flex justify-center text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={19}
                    className="fill-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-2 text-sm text-gray-500">
                342 Reviews
              </p>
            </div>

            <div className="flex-1 space-y-3">

              {[5, 4, 3, 2, 1].map((rating) => (
                <div
                  key={rating}
                  className="flex items-center gap-3"
                >
                  <span className="w-5 text-sm font-semibold">
                    {rating}
                  </span>

                  <Star
                    size={15}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <div className="h-2 flex-1 rounded-full bg-gray-200">
                    <div
                      className="h-2 rounded-full bg-yellow-400"
                      style={{
                        width:
                          rating === 5
                            ? "90%"
                            : rating === 4
                            ? "70%"
                            : rating === 3
                            ? "25%"
                            : "8%",
                      }}
                    />
                  </div>
                </div>
              ))}

            </div>

          </div>

          <div className="mt-8 divide-y">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="py-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-extrabold">
                      {review.name}
                    </h3>

                    <div className="mt-1 flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          size={15}
                          className={
                            star <= review.rating
                              ? "fill-yellow-400"
                              : "text-gray-300"
                          }
                        />
                      ))}
                    </div>
                  </div>

                  <span className="text-xs text-gray-400">
                    {review.date}
                  </span>
                </div>

                <p className="mt-3 leading-6 text-gray-600">
                  {review.text}
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default StoreReviews;