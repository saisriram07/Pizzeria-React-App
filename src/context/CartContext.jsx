import React, { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // -------------------------
  // Current User
  // -------------------------

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const cartKey = currentUser
    ? `cart_${currentUser.email}`
    : "guest_cart";

  // -------------------------
  // Load Cart
  // -------------------------

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem(cartKey)) || [];
    setCart(savedCart);
  }, [cartKey]);

  // -------------------------
  // Listen for Login / Logout
  // -------------------------

  useEffect(() => {
    const handleStorage = () => {
      setCurrentUser(
        JSON.parse(localStorage.getItem("currentUser")) || null
      );
    };

    window.addEventListener("storage", handleStorage);

    return () =>
      window.removeEventListener("storage", handleStorage);
  }, []);

  // -------------------------
  // Save Cart
  // -------------------------

  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, cartKey]);

  // -------------------------
  // Normal Pizza
  // -------------------------

  const addToCart = (pizza) => {
    setCart((prevCart) => {
      const exist = prevCart.find(
        (item) =>
          item.id === pizza.id &&
          (!item.toppings || item.toppings.length === 0)
      );

      if (exist) {
        return prevCart.map((item) =>
          item.id === pizza.id &&
          (!item.toppings || item.toppings.length === 0)
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prevCart,
        {
          ...pizza,
          toppings: [],
          finalPrice: Number(pizza.price),
          quantity: 1,
        },
      ];
    });
  };

  // -------------------------
  // Customized Pizza
  // -------------------------

  const addCustomizedPizza = (pizza, toppings) => {
    const toppingPrice = toppings.reduce(
      (sum, item) => sum + Number(item.price),
      0
    );

    const finalPrice = Number(pizza.price) + toppingPrice;

    setCart((prevCart) => {
      const exist = prevCart.find(
        (item) =>
          item.id === pizza.id &&
          JSON.stringify(item.toppings) ===
            JSON.stringify(toppings)
      );

      if (exist) {
        return prevCart.map((item) =>
          item.id === pizza.id &&
          JSON.stringify(item.toppings) ===
            JSON.stringify(toppings)
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item
        );
      }

      return [
        ...prevCart,
        {
          ...pizza,
          toppings,
          finalPrice,
          quantity: 1,
        },
      ];
    });
  };

  // -------------------------
  // Increase Quantity
  // -------------------------

  const increaseQuantity = (id, toppings = []) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id &&
        JSON.stringify(item.toppings || []) ===
          JSON.stringify(toppings || [])
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // -------------------------
  // Decrease Quantity
  // -------------------------

  const decreaseQuantity = (id, toppings = []) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id &&
          JSON.stringify(item.toppings || []) ===
            JSON.stringify(toppings || [])
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // -------------------------
  // Remove Item
  // -------------------------

  const removeItem = (id, toppings = []) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) =>
          !(
            item.id === id &&
            JSON.stringify(item.toppings || []) ===
              JSON.stringify(toppings || [])
          )
      )
    );
  };

  // -------------------------
  // Clear Cart
  // -------------------------

  const clearCart = () => {
    setCart([]);
  };

  // -------------------------
  // Totals
  // -------------------------

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = cart.reduce(
    (sum, item) =>
      sum +
      (item.finalPrice ?? Number(item.price)) *
        item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        addCustomizedPizza,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
        totalItems,
        totalAmount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};