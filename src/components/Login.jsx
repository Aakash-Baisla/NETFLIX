import { useState } from "react";
import Header from "./Header";

const Login = () => {
    const [isSignInForm,setIsSignInForm] = useState(true)

    const toggleSignInForm = ()=>{
        setIsSignInForm(!isSignInForm)
    }

  return (
    <div className="relative min-h-screen">
      <Header />
      
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          className="h-full w-full object-cover"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/3e930738-382a-40ff-ab25-94d9e4955206/web/IN-en-20261221-TRIFECTA-perspective_30475b52-5a55-4a74-a2cd-92316e3ef0dd_large.jpg"
          alt="background-logo"
        />
      </div>

      {/* Centered Login Form */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full md:w-3/12 absolute p-12 bg-black/80 my-36 mx-auto right-0 left-0 text-white rounded-lg"
      >
        <h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
        {!isSignInForm && (
            <input
          type="text"
          placeholder="Full Name"
          className="p-4 my-4 w-full bg-gray-700/80 rounded"
        />
        )}
        <input
          type="email"
          placeholder="Email Address"
          className="p-4 my-4 w-full bg-gray-700/80 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          className="p-4 my-4 w-full bg-gray-700/80 rounded"
        />
        <button
          type="submit"
          className="p-4 my-6 bg-red-700 hover:bg-red-800 w-full rounded-lg font-semibold cursor-pointer"
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix? Sign Up Now" : "Already Registered? Sign in Now"}</p>
      </form>
    </div>
  );
};

export default Login;
