import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();

  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    totalItems,
    totalAmount,
  } = useContext(CartContext);

  const handleCheckout = () => {
    const currentUser = JSON.parse(
      localStorage.getItem("currentUser")
    );

    if (!currentUser) {
      alert("Please Login or Register to Continue Checkout.");
      navigate("/login");
      return;
    }

    navigate("/checkout");
  };

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        Shopping Cart
      </h2>

      {cart.length === 0 ? (

        <div className="text-center">

          <h4>Your Cart is Empty</h4>

          <button
            className="btn btn-warning mt-3"
            onClick={() => navigate("/order")}
          >
            Order Pizza
          </button>

        </div>

      ) : (

        <>
          {cart.map((item) => (

            <div
              className="card mb-3 shadow-sm"
              key={`${item.id}-${JSON.stringify(item.toppings || [])}`}
            >

              <div className="row g-0">

                <div className="col-md-3 text-center p-3">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-image"
                    style={{
                      width: "180px",
                      height: "180px",
                      objectFit: "cover",
                    }}
                  />

                </div>

                <div className="col-md-9">

                  <div className="card-body">

                    <h3>{item.name}</h3>

                    <h5 className="text-success">
                      ₹ {item.finalPrice || item.price}
                    </h5>

                    {item.toppings &&
                      item.toppings.length > 0 && (

                        <div className="mb-3">

                          <strong>
                            Selected Toppings:
                          </strong>

                          <ul className="mt-2">

                            {item.toppings.map((top) => (

                              <li key={top.id}>
                                {top.tname} (+₹{top.price})
                              </li>

                            ))}

                          </ul>

                        </div>

                      )}

                    <div className="d-flex align-items-center gap-3">

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          decreaseQuantity(
                            item.id,
                            item.toppings || []
                          )
                        }
                      >
                        -
                      </button>

                      <h5 className="mb-0">
                        {item.quantity}
                      </h5>

                      <button
                        className="btn btn-success"
                        onClick={() =>
                          increaseQuantity(
                            item.id,
                            item.toppings || []
                          )
                        }
                      >
                        +
                      </button>

                    </div>

                    <h4 className="mt-3">
                      Total : ₹
                      {(item.finalPrice || item.price) *
                        item.quantity}
                    </h4>

                    <button
                      className="btn btn-outline-danger mt-3"
                      onClick={() =>
                        removeItem(
                          item.id,
                          item.toppings || []
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

          <div className="summary text-end p-4 shadow rounded bg-light">

            <h4>
              Total Items : {totalItems}
            </h4>

            <h2 className="text-danger">
              Grand Total : ₹ {totalAmount}
            </h2>

            <button
              className="btn btn-warning btn-lg mt-3"
              onClick={handleCheckout}
            >
              Proceed To Checkout
            </button>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;