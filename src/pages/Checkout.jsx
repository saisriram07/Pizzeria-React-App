import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const {
    cart,
    totalItems,
    totalAmount,
    clearCart,
  } = useContext(CartContext);

  const handlePlaceOrder = () => {
    const orderId =
      "PZ" + Math.floor(Math.random() * 1000000);

    localStorage.setItem(
      "lastOrder",
      JSON.stringify({
        orderId,
        items: cart,
        total: totalAmount,
        totalItems,
        date: new Date().toLocaleString(),
      })
    );

    clearCart();

    navigate("/success");
  };

  if (cart.length === 0) {
    return (
      <div className="container text-center mt-5">

        <h2>Your Cart is Empty</h2>

        <button
          className="btn btn-warning mt-3"
          onClick={() => navigate("/order")}
        >
          Order Pizza
        </button>

      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">

      <h2 className="text-center mb-4">
        Checkout
      </h2>

      <div className="card shadow">

        <div className="card-body">

          <h4 className="mb-4">
            Order Summary
          </h4>

          {cart.map((item, index) => (

            <div
              key={index}
              className="border rounded p-3 mb-3"
            >

              <div className="row align-items-center">

                <div className="col-md-3 text-center">

                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "150px",
                      height: "150px",
                      objectFit: "cover",
                    }}
                  />

                </div>

                <div className="col-md-9">

                  <h4>{item.name}</h4>

                  {item.toppings &&
                    item.toppings.length > 0 && (
                      <>
                        <strong>
                          Selected Toppings
                        </strong>

                        <ul>

                          {item.toppings.map((top) => (

                            <li key={top.id}>
                              {top.tname} (+₹{top.price})
                            </li>

                          ))}

                        </ul>
                      </>
                    )}

                  <h5>
                    Quantity : {item.quantity}
                  </h5>

                  <h5 className="text-success">

                    Price :
                    {" "}
                    ₹
                    {(item.finalPrice ||
                      item.price) *
                      item.quantity}

                  </h5>

                </div>

              </div>

            </div>

          ))}

          <hr />

          <div className="text-end">

            <h4>
              Total Items :
              {" "}
              {totalItems}
            </h4>

            <h2 className="text-danger">

              Grand Total :
              {" "}
              ₹
              {totalAmount}

            </h2>

          </div>

          <div className="text-center mt-4">

            <button
              className="btn btn-success btn-lg px-5"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;