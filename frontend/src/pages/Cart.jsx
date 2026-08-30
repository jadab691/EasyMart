import { useContext } from "react";
import { CartContext } from "../Context/CartContext.jsx";

export default function Cart() {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useContext(CartContext);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">

      <div className="mx-auto max-w-5xl">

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
          </div>

        ) : (

          <div className="space-y-4">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex items-center gap-5 rounded-2xl bg-white p-5 shadow"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 rounded-xl object-cover"
                />

                <div className="flex-1">

                  <h3 className="text-lg font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <p className="mt-1 text-gray-600">
                    ৳{Number(item.price).toLocaleString()}
                  </p>

                  <div className="mt-3 flex items-center gap-3">

                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="h-8 w-8 rounded-lg bg-gray-200 font-bold"
                    >
                      -
                    </button>

                    <span className="font-semibold">
                      {item.quantity}
                    </span>

                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="h-8 w-8 rounded-lg bg-gray-200 font-bold"
                    >
                      +
                    </button>

                  </div>

                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="rounded-lg bg-red-500 px-4 py-2 text-white"
                >
                  Remove
                </button>

              </div>

            ))}

            <div className="rounded-2xl bg-white p-6 text-right shadow">

              <h2 className="text-2xl font-bold text-gray-900">
                Total: ৳{Number(cartTotal).toLocaleString()}
              </h2>

              <button className="mt-4 rounded-xl bg-black px-6 py-3 font-semibold text-white">
                Checkout
              </button>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}