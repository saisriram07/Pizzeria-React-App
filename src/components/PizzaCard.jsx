import React from "react";
import "./PizzaCard.css";

function PizzaCard({ pizza }) {
  return (
    <div className="card shadow-sm h-100">

      <div className="row g-0">

        <div className="col-md-4">

          <img
            src={pizza.image}
            alt={pizza.name}
            className="pizza-image"
          />

        </div>

        <div className="col-md-8">

          <div className="card-body">

            <div className="d-flex justify-content-between">

              <h4>{pizza.name}</h4>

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

            <p>

              {pizza.description}

            </p>

            <strong>Ingredients</strong>

            <p>

              {pizza.ingredients.join(", ")}

            </p>

            <strong>Toppings</strong>

            <p>

              {pizza.topping.join(", ")}

            </p>

            <div className="d-flex justify-content-between align-items-center mt-3">

              <h4>

                ₹ {pizza.price}

              </h4>

              <button className="btn btn-warning">

                Add To Cart

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PizzaCard;