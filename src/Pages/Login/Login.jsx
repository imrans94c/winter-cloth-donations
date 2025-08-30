import React, { useState } from "react";
import UseAuth from "../../Hooks/UseAuth";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PasswordResetModal from "../../Components/PasswordResetModal/PasswordResetModal";
import SocialLogin from "../../Components/SocialLogin/SocialLogin";

export const Login = () => {
  const { signInUser, setUser } = UseAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location?.state || "/";
  const [error, setError] = useState({});
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const email = form.get("email");
    const password = form.get("password");
    console.log(email, password);

    signInUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        setUser(user);
        console.log("🎉 Account Login successfully");
        navigate(from);
      })
      .catch((error) => {
        console.error(error.message);
        setError(error);
      });
  };
  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda a
            id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleSubmit} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Email</span>
              </label>
              <input
                name="email"
                type="email"
                placeholder="email"
                className="input input-bordered"
                required
              />
            </div>
            <div className="form-control">
              <label className="label">
                <span className="label-text">Password</span>
              </label>
              <input
                name="password"
                type="password"
                placeholder="password"
                className="input input-bordered"
                required
              />

              <PasswordResetModal />
            </div>
            <div className="form-control mt-6 p-0">
              <button className="btn btn-neutral w-full">Login</button>
            </div>

            {error?.message && (
              <label className="label text-sm text-red-600">
                {error.message}
              </label>
            )}

            <label className="label flex justify-evenly text-center">
              New here?{" "}
              <Link to="/register" className="label-text-alt link link-hover">
                Create an account
              </Link>
            </label>
          </form>
          <SocialLogin></SocialLogin>
        </div>
      </div>
    </div>
  );
};

export default Login;
