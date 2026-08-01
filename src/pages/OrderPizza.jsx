import React, { useContext } from "react";
import pizzas from "../data/pizzas.json";
import { CartContext } from "../context/CartContext";
import "./OrderPizza.css";

function OrderPizza() {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Order Pizza
      </h2>

      <div className="row">

        {pizzas.map((pizza) => (

          <div className="col-lg-6 mb-4" key={pizza.id}>

            <div className="card shadow h-100">

              <div className="row g-0">

                <div className="col-md-4 d-flex align-items-center justify-content-center">

                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="img-fluid rounded-start"
                    style={{
                      width: "180px",
                      height: "180px",
                      objectFit: "cover",
                      padding: "10px",
                    }}
                  />

                </div>

                <div className="col-md-8">

                  <div className="card-body">

                    <div className="d-flex justify-content-between">

                      <h5>{pizza.name}</h5>

                      <span
                        className={
                          pizza.type === "veg"
                            ? "badge bg-success"
                            : "badge bg-danger"
                        }
                      >
                        {pizza.type.toUpperCase()}
                      </span>

                    </div>

                    <p style={{ fontSize: "14px" }}>
                      {pizza.description}
                    </p>

                    <p>
                      <strong>Ingredients :</strong>
                    </p>

                    <small>
                      {pizza.ingredients.join(", ")}
                    </small>

                    <br />
                    <br />

                    <p>
                      <strong>Toppings :</strong>
                    </p>

                    <small>
                      {pizza.topping.join(", ")}
                    </small>

                    <hr />

                    <div className="d-flex justify-content-between align-items-center">

                      <h4 className="text-success">
                        ₹ {pizza.price}
                      </h4>

                      <button
                        className="btn btn-success"
                        onClick={() => addToCart(pizza)}
                      >
                        Add To Cart
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default OrderPizza;