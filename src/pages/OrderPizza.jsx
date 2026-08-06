import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import pizzas from "../data/pizzas.json";
import { CartContext } from "../context/CartContext";
import "./OrderPizza.css";

function OrderPizza() {
  const navigate = useNavigate();

  const {
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    getItemQuantity,
  } = useContext(CartContext);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filteredPizzas = pizzas.filter((pizza) => {
    const matchName = pizza.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchType =
      filter === "all" ? true : pizza.type === filter;

    return matchName && matchType;
  });

  const handleCustomize = (pizza) => {
    localStorage.setItem(
      "selectedPizza",
      JSON.stringify(pizza)
    );

    navigate("/build");
  };

  return (
    <div className="order-page">

      <div className="order-container">

        <div className="order-header">

          <h2 className="order-title">
            Order Pizza
          </h2>

          <div className="order-controls">

            <input
              type="text"
              placeholder="Search pizzas..."
              className="search-box"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

            <div className="filter-buttons">

              <button
                className={
                  filter === "all"
                    ? "active-filter"
                    : ""
                }
                onClick={() => setFilter("all")}
              >
                All
              </button>

              <button
                className={
                  filter === "veg"
                    ? "active-filter"
                    : ""
                }
                onClick={() => setFilter("veg")}
              >
                Veg
              </button>

              <button
                className={
                  filter === "nonveg"
                    ? "active-filter"
                    : ""
                }
                onClick={() =>
                  setFilter("nonveg")
                }
              >
                Non-Veg
              </button>

            </div>

          </div>

        </div>

        <div className="pizza-grid">

          {filteredPizzas.map((pizza) => {

            const quantity =
              getItemQuantity(pizza.id);

            return (

              <div
                className="pizza-card"
                key={pizza.id}
              >

                <div className="pizza-info">

                  <div className="pizza-heading">

                    <h3>{pizza.name}</h3>

                    <span
                      className={`food-type ${pizza.type}`}
                    >
                      ■
                    </span>

                  </div>

                  <p className="pizza-description">
                    {pizza.description}
                  </p>

                  <div className="pizza-details">

                    <strong>
                      Ingredients :
                    </strong>

                    <p>
                      {pizza.ingredients.join(", ")}
                    </p>

                  </div>

                  <div className="pizza-details">

                    <strong>
                      Toppings :
                    </strong>

                    <p>
                      {pizza.topping.join(", ")}
                    </p>

                  </div>

                  <div className="pizza-price">
                    ₹{pizza.price}
                  </div>

                </div>

                <div className="pizza-image-section">

                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="pizza-image"
                  />

                  {quantity === 0 ? (

                    <button
                      className="add-cart-btn"
                      onClick={() =>
                        addToCart(pizza)
                      }
                    >
                      Add To Cart
                    </button>

                  ) : (

                    <div className="quantity-box">

                      <button
                        className="qty-btn"
                        onClick={() =>
                          decreaseQuantity(
                            pizza.id
                          )
                        }
                      >
                        -
                      </button>

                      <span className="qty-number">
                        {quantity}
                      </span>

                      <button
                        className="qty-btn"
                        onClick={() =>
                          increaseQuantity(
                            pizza.id
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                  )}

                  <button
                    className="customize-btn"
                    onClick={() =>
                      handleCustomize(pizza)
                    }
                  >
                    Customize
                  </button>

                </div>

              </div>

            );
          })}

          {filteredPizzas.length === 0 && (

            <div className="text-center mt-5">

              <h4>No Pizza Found</h4>

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default OrderPizza;