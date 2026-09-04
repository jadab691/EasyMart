import { createContext, useState, useEffect } from "react";

export const CartContext = createContext();

function CartProvider({ children }) {
  // =========================
  // CART
  // =========================

  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("easymart-cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  // =========================
  // ORDERS
  // =========================

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("easymart-orders");

    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // =========================
  // SAVE CART
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "easymart-cart",
      JSON.stringify(cartItems)
    );
  }, [cartItems]);

  // =========================
  // SAVE ORDERS
  // =========================

  useEffect(() => {
    localStorage.setItem(
      "easymart-orders",
      JSON.stringify(orders)
    );
  }, [orders]);

  // =========================
  // ADD TO CART
  // =========================

  const addToCart = (product) => {
    setCartItems((previousItems) => {
      const existingProduct = previousItems.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return previousItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...previousItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  // =========================
  // INCREASE QUANTITY
  // =========================

  const increaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // =========================
  // DECREASE QUANTITY
  // =========================

  const decreaseQuantity = (id) => {
    setCartItems((previousItems) =>
      previousItems
        .map((item) =>
          item.id === id
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // =========================
  // REMOVE FROM CART
  // =========================

  const removeFromCart = (id) => {
    setCartItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // =========================
  // CLEAR CART
  // =========================

  const clearCart = () => {
    setCartItems([]);
  };

  // =========================
  // ADD ORDER
  // =========================

  const addOrder = (order) => {
    setOrders((previousOrders) => [
      ...previousOrders,
      order,
    ]);
  };

  // =========================
  // CART COUNT
  // =========================

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // =========================
  // CART TOTAL
  // =========================

  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // =========================
  // ORDER COUNT
  // =========================

  const orderCount = orders.length;

  return (
    <CartContext.Provider
      value={{
        // Cart
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotal,

        // Orders
        orders,
        addOrder,
        orderCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;