import { createContext, useState } from "react";

export const WishlistContext = createContext();

const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([]);

  // Add product to wishlist
  const addToWishlist = (product) => {
    setWishlistItems((previousItems) => {
      const exists = previousItems.find(
        (item) => item.id === product.id
      );

      if (exists) {
        return previousItems;
      }

      return [...previousItems, product];
    });
  };

  // Remove product from wishlist
  const removeWishlist = (id) => {
    setWishlistItems((previousItems) =>
      previousItems.filter((item) => item.id !== id)
    );
  };

  // Wishlist count
  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        addToWishlist,
        removeWishlist,
        wishlistCount,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export default WishlistProvider;