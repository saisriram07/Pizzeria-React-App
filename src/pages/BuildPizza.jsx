import React, { useContext, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toppingsData from "../data/toppings.json";
import { CartContext } from "../context/CartContext";
import "./BuildPizza.css";

function BuildPizza() {
  const navigate = useNavigate();
  const location = useLocation();

  const { addCustomizedPizza } = useContext(CartContext);

  // Selected pizza from OrderPizza page
  const pizza = location.state?.pizza;

  const [selectedToppings, setSelectedToppings] = useState([]);

  // Calculate toppings price
  const toppingsPrice = selectedToppings.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  // If no pizza is selected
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

  // Select / Unselect toppings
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

  // Final Total
  const finalPrice =
    Number(pizza.price) + toppingsPrice;

  // Build Pizza
  const handleBuildPizza = () => {
    addCustomizedPizza(
      pizza,
      selectedToppings
    );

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
        {/* LEFT SIDE */}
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

        {/* RIGHT SIDE */}
        <div className="col-lg-4">
          <div className="card shadow">
            <div className="card-body text-center">
              <img
                src={pizza.image}
                alt={pizza.name}
                className="img-fluid rounded-circle mb-3"
                style={{
                  width: "220px",
                  height: "220px",
                  objectFit: "cover",
                }}
              />

              <h3>{pizza.name}</h3>

              <h5 className="text-success">
                ₹ {pizza.price}
              </h5>

              <hr />

              <h5 className="mb-3">
                Selected Toppings
              </h5>

              {selectedToppings.length === 0 ? (
                <p className="text-muted">
                  No toppings selected
                </p>
              ) : (
                <ul
                  className="list-group mb-3"
                  style={{
                    maxHeight: "220px",
                    overflowY: "auto",
                  }}
                >
                  {selectedToppings.map((item) => (
                    <li
                      key={item.id}
                      className="list-group-item d-flex justify-content-between"
                    >
                      <span>{item.tname}</span>

                      <span>₹ {item.price}</span>
                    </li>
                  ))}
                </ul>
              )}

              <hr />

              <div className="d-flex justify-content-between">
                <strong>Pizza Price</strong>

                <strong>₹ {pizza.price}</strong>
              </div>

              <div className="d-flex justify-content-between mt-2">
                <strong>Toppings</strong>

                <strong>₹ {toppingsPrice}</strong>
              </div>

              <hr />

              <div className="d-flex justify-content-between">
                <h4>Total Cost</h4>

                <h4 className="text-danger">
                  ₹ {finalPrice}
                </h4>
              </div>

              <button
                className="btn btn-warning w-100 mt-4"
                onClick={handleBuildPizza}
              >
                Build Ur Pizza
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BuildPizza;