import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (u) =>
        u.email === login.email &&
        u.password === login.password
    );

    if (!validUser) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(validUser)
    );

    alert("Login Successful");

    // Reload app so Navbar updates immediately
    window.location.href = "/";
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow">
            <div className="card-body">

              <h2 className="text-center mb-4">
                Login
              </h2>

              <form onSubmit={handleLogin}>

                <div className="mb-3">
                  <label>Email</label>

                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={login.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Password</label>

                  <input
                    type="password"
                    className="form-control"
                    name="password"
                    value={login.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  className="btn btn-warning w-100"
                >
                  Login
                </button>

              </form>

              <p className="text-center mt-3">

                New User?

                <Link to="/register">
                  {" "}
                  Register
                </Link>

              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;