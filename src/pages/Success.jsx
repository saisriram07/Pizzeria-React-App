import React from "react";
import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();

  const order =
    JSON.parse(localStorage.getItem("lastOrder")) || {};

  return (
    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-8">

          <div className="card shadow-lg text-center">

            <div className="card-body p-5">

              <h1 className="text-success mb-4">
                🎉 Order Placed Successfully!
              </h1>

              <h4 className="mb-4">
                Thank you for ordering from
                {" "}
                <span className="text-danger">
                  Pizzeria
                </span>
              </h4>

              <hr />

              <div className="my-4">

                <h5>
                  Order ID
                </h5>

                <h3 className="text-primary">
                  {order.orderId}
                </h3>

              </div>

              <div className="my-4">

                <h5>
                  Order Date
                </h5>

                <p>
                  {order.date}
                </p>

              </div>

              <div className="my-4">

                <h5>
                  Total Items
                </h5>

                <h4>
                  {order.totalItems}
                </h4>

              </div>

              <div className="my-4">

                <h5>
                  Grand Total
                </h5>

                <h2 className="text-danger">
                  ₹ {order.total}
                </h2>

              </div>

              <div className="alert alert-warning mt-4">

                🍕 Your delicious pizza is being prepared.

                <br />

                Estimated Delivery Time

                <strong>
                  {" "}
                  30 - 45 Minutes
                </strong>

              </div>

              <button
                className="btn btn-warning btn-lg mt-4"
                onClick={() => navigate("/order")}
              >
                Continue Shopping
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Success;