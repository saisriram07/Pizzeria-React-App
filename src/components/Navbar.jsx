import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar() {
  const { totalItems, totalAmount } = useContext(CartContext);

  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  useEffect(() => {
    const loadUser = () => {
      const user = JSON.parse(localStorage.getItem("currentUser"));
      setCurrentUser(user || null);
    };

    loadUser();

    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    window.location.href = "/login";
  };

  // Display Name
  const displayName = currentUser
    ? currentUser.username ||
      currentUser.name ||
      currentUser.email ||
      "User"
    : "";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container">

        <Link
          className="navbar-brand d-flex align-items-center"
          to="/"
        >
          <img
            src={logo}
            alt="Logo"
            width="40"
            height="40"
            className="me-2 rounded-circle"
          />

          <strong>Pizzeria</strong>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarNav"
        >

          <ul className="navbar-nav me-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/">
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/order">
                Order Pizza
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/build">
                Build Ur Pizza
              </NavLink>
            </li>

          </ul>

          <ul className="navbar-nav align-items-center">

            <li className="nav-item me-3">
              <Link
                to="/cart"
                className="btn btn-warning"
              >
                🛒 Shopping Cart ({totalItems}) ₹{totalAmount}
              </Link>
            </li>

            {currentUser ? (
              <>
                <li className="nav-item me-3">
                  <span className="navbar-text text-white fw-bold">
                    Welcome, {displayName}
                  </span>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item me-2">
                  <Link
                    to="/login"
                    className="btn btn-outline-light"
                  >
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/register"
                    className="btn btn-light"
                  >
                    Register
                  </Link>
                </li>
              </>
            )}

          </ul>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;