import React, { useContext, useState } from "react";
import toppingsData from "../data/toppings.json";
import { CartContext } from "../context/CartContext";
import "./BuildPizza.css";

function BuildPizza() {
  const { addCustomizedPizza } = useContext(CartContext);

  // Build Your Own Pizza (No Base Price)
  const basePizza = {
    id: Date.now().toString(),
    name: "Build Your Own Pizza",
    price: 0,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
    description:
      "Customize your pizza by selecting your favourite toppings."
  };

  const [selectedToppings, setSelectedToppings] = useState([]);

  const toggleTopping = (topping) => {
    const exists = selectedToppings.some(
      (item) => item.id === topping.id
    );

    if (exists) {
      setSelectedToppings((prev) =>
        prev.filter((item) => item.id !== topping.id)
      );
    } else {
      setSelectedToppings((prev) => [...prev, topping]);
    }
  };

  const handleBuildPizza = () => {
    if (selectedToppings.length === 0) {
      alert("Please select at least one topping.");
      return;
    }

    addCustomizedPizza(basePizza, selectedToppings);

    alert("Customized Pizza Added To Cart!");

    setSelectedToppings([]);
  };

  return (
    <div className="container mt-4 mb-5">

      <h2 className="text-center mb-3">
        Build Ur Pizza
      </h2>

      <p className="text-center text-muted">
        Choose your favourite toppings and build your own pizza.
      </p>

      <div className="table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">

            <tr>
              <th width="120">Image</th>
              <th>Topping</th>
              <th width="120">Price</th>
              <th width="120">Select</th>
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

                <td>
                  <strong>{item.tname}</strong>
                </td>

                <td>
                  ₹{item.price}
                </td>

                <td className="text-center">

                  <input
                    type="checkbox"
                    checked={selectedToppings.some(
                      (top) => top.id === item.id
                    )}
                    onChange={() => toggleTopping(item)}
                  />

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="text-center mt-4">

        <button
          className="btn btn-warning btn-lg px-5"
          onClick={handleBuildPizza}
        >
          Build Ur Pizza
        </button>

      </div>

    </div>
  );
}

export default BuildPizza;