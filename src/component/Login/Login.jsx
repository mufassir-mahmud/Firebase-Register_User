import { sendPasswordResetEmail, signInWithEmailAndPassword } from "firebase/auth";
import React, { useRef, useState } from "react";
import { auth } from "../../firebase.init";
import { ToastContainer, toast, Bounce } from "react-toastify";
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";

const Login = () => {
  const [user,setUser] = useState(null);
  const [show, setShow] = useState(false);
  const emailRef = useRef();
  const handleForget = () =>{
    const email = emailRef.current.value;
    sendPasswordResetEmail(auth,email)
    .then(() =>{
        toast.success("✅ A varification was Send in your mail!");
    })
  }
  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    signInWithEmailAndPassword(auth, email, password)
      .then((result) => {
        setUser(result.user)
        console.log(result);
        if (!result.user.emailVerified) {
          toast.warning("Your Email is not verified!");
        } else {
          toast.success("✅ Login successful!");
        }

        e.target.email.value = "";
        e.target.password.value = "";
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  return (
    <div className="flex justify-center flex-col items-center">
      <h2 className="text-3xl">Please Login</h2>
      <form onSubmit={handleLogin}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend text-center text-2xl">
            Login
          </legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            ref={emailRef}
            name="email"
            placeholder="Email"
          />

          <label className="input validator">
            <svg
              className="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeWidth="2.5"
                fill="none"
                stroke="currentColor"
              >
                <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                <circle cx="16.5" cy="7.5" r=".5" fill="currentColor"></circle>
              </g>
            </svg>
            <input
              type={show ? "text" : "password"}
              required
              name="password"
              placeholder="Password"
              minlength="8"
              pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
              title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
            />
            <button
              type="button"
              onClick={() => {
                setShow(!show);
              }}
            >
              {show ? <FaEyeSlash /> : <FaEye />}
            </button>
          </label>
          <p className="validator-hint hidden">
            Must be more than 8 characters, including
            <br />
            At least one number <br />
            At least one lowercase letter <br />
            At least one uppercase letter
          </p>

          <button className="btn btn-neutral mt-4">Login</button>
          <div onClick={handleForget}><a className="link link-hover">Forgot password?</a></div>
        </fieldset>
        <p className="text-sm">
          Don't Have an Account ? Please{" "}
          <Link className="text-blue-600 underline" to={"/register"}>
            Register
          </Link>{" "}
        </p>
      </form>
      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />

     {
      user && <div>
        <h2>{user.displayName}</h2>
        <p>{user.email}</p>
      </div>
     }
    </div>
  );
};

export default Login;
