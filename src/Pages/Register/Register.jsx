import { useNavigate } from "react-router-dom";
import UseAuth from "../../Hooks/UseAuth";
import { useState } from "react";
import { fetchSignInMethodsForEmail } from "firebase/auth";
import auth from "../../Firebase/FirebaseConfig";

const Register = () => {
  const { createUser, updateUserProfile, setUser } = UseAuth();
  const [error, setError] = useState({});
  // const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const from = "/";

  //   try {
  //     const methods = await fetchSignInMethodsForEmail(auth, email);

  //     if (methods.length > 0) {
  //       console.log("✅ Email already exists:", email);
  //       return true; // user exists
  //     } else {
  //       console.log("❌ Email is available:", email);
  //       return false; // user does not exist
  //     }
  //   } catch (error) {
  //     console.error("⚠️ Error checking email:", error.message);
  //     return false;
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get("name");
    console.log(name);
    if (name.length < 5) {
      setError({ ...error, name: "must be more the 5 character long" });
      return;
    }
    const email = form.get("email");
    console.log(email);

    const image = form.get("photo");
    const password = form.get("password");
    setPassword(password);
    const regex = /^(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

    if (!regex.test(password)) {
      setError({
        ...error,
        password:
          "Password must be at least 8 characters and \n include uppercase and lowercase letters.",
      });
      return;
    }

    // create user and update profile
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);

        setUser(user);
        updateUserProfile(name, image)
          .then(() => {
            navigate(from);
          })
          .catch((error) => {
            error;
          });
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
        errorCode, errorMessage;
        setMessage("❌ Error: " + error.message);
      });
  };

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Register now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda a
            id nisi.
          </p>
        </div>
        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form onSubmit={handleSubmit} className="card-body">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Full Name</span>
              </label>
              <input
                name="name"
                type="text"
                placeholder="Full Name"
                className="input input-bordered"
                required
              />
              {error.name && (
                <label className="label text-xs text-red-500">
                  {error.name}
                </label>
              )}
            </div>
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
                <span className="label-text">Image Url</span>
              </label>
              <input
                name="image"
                type="text"
                placeholder="Image-url"
                className="input input-bordered"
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
              {error.password && (
                <label
                  className="label text-sm text-red-500"
                  style={{ whiteSpace: "pre-line" }}
                >
                  {error.password}
                </label>
              )}

              <label className="label pt-5">
                <a href="#" className="label-text-alt link link-hover">
                  Forgot password?
                </a>
              </label>
            </div>
            <div className="form-control mt-6">
              <button className="btn btn-neutral w-full ">Register</button>
            </div>
          </form>
          {/* {message && (
            <label className=" label w-84 h-7 mt-3 text-xs text-red-500">
              {message}
            </label>
          )} */}

          <p className="text-center p-5">
            Have an account ? <a href="/login">Please login</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
