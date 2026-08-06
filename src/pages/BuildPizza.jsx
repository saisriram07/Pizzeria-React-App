import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import toppingsData from "../data/toppings.json";
import { CartContext } from "../context/CartContext";
import "./BuildPizza.css";

function BuildPizza() {
  const navigate = useNavigate();

  const { addCustomizedPizza } = useContext(CartContext);

  // Load selected pizza from localStorage
  const pizza = JSON.parse(
    localStorage.getItem("selectedPizza")
  );

  const [selectedToppings, setSelectedToppings] = useState([]);

  const toppingsPrice = selectedToppings.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  if (!pizza) {
    return (
      <div className="container mt-5 text-center">

        <h2>No Pizza Selected</h2>

        <p>Please choose a pizza from Order Pizza.</p>

        <button
          className="btn btn-warning"
          onClick={() => navigate("/order")}
        >
          Go To Order Pizza
        </button>

      </div>
    );
  }

  const toggleTopping = (item) => {
    const exists = selectedToppings.find(
      (top) => top.id === item.id
    );

    if (exists) {
      setSelectedToppings(
        selectedToppings.filter(
          (top) => top.id !== item.id
        )
      );
    } else {
      setSelectedToppings([
        ...selectedToppings,
        item,
      ]);
    }
  };

  const finalPrice =
    Number(pizza.price) + toppingsPrice;

  const handleBuildPizza = () => {
    addCustomizedPizza(
      pizza,
      selectedToppings
    );

    // Remove selected pizza after adding to cart
    localStorage.removeItem("selectedPizza");

    alert("Customized Pizza Added To Cart");

    navigate("/cart");
  };

  return (
    <div className="container mt-4 mb-5">

      <h2 className="text-center mb-4">
        Build Ur Pizza
      </h2>

      <p className="text-center text-muted mb-4">
        Customize your pizza by choosing toppings.
      </p>

      <div className="row">

        <div className="col-lg-8">

          <table className="table table-bordered table-hover align-middle">

            <thead className="table-dark">

              <tr>

                <th width="120">Image</th>

                <th>Topping</th>

                <th width="120">Price</th>

                <th width="100">Select</th>

              </tr>

            </thead>

            <tbody>

              {toppingsData.map((item) => (

                <tr key={item.id}>

                  <td>

                    <img
                      src={item.image}
                      alt={item.tname}
                      style={{
                        width: "70px",
                        height: "70px",
                        objectFit: "cover",
                      }}
                    />

                  </td>

                  <td>{item.tname}</td>

                  <td>₹ {item.price}</td>

                  <td className="text-center">

                    <input
                      type="checkbox"
                      checked={selectedToppings.some(
                        (top) => top.id === item.id
                      )}
                      onChange={() =>
                        toggleTopping(item)
                      }
                    />

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

        <div className="col-lg-4">

          <div className="preview-card">

            <div className="pizza-preview">

              <img
                src={pizza.image}
                alt={pizza.name}
                className="preview-pizza-img"
              />

              <h2>{pizza.name}</h2>

              <p className="pizza-price">
                ₹ {pizza.price}
              </p>

            </div>

            <div className="selected-box">

              <h5>🍕 Selected Toppings</h5>

              {selectedToppings.length === 0 ? (

                <p className="empty-text">
                  No toppings selected
                </p>

              ) : (

                selectedToppings.map((item) => (

                  <div
                    key={item.id}
                    className="topping-row"
                  >

                    <span>{item.tname}</span>

                    <span>₹ {item.price}</span>

                  </div>

                ))

              )}

            </div>

            <div className="price-summary">

              <div className="summary-row">

                <span>Pizza Price</span>

                <span>₹ {pizza.price}</span>

              </div>

              <div className="summary-row">

                <span>Toppings</span>

                <span>₹ {toppingsPrice}</span>

              </div>

              <hr />

              <div className="summary-total">

                <span>Total</span>

                <span>₹ {finalPrice}</span>

              </div>

            </div>

            <button
              className="build-btn"
              onClick={handleBuildPizza}
            >
              🍕 Build My Pizza
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default BuildPizza;