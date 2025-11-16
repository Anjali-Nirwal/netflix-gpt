import Header from "./Header.js";
import{ useState } from "react";

const Login = () => {
  const [isSignInForm , setIsSignInForm] = useState(true);
   const toggleSignInForm =()=>{
    setIsSignInForm(!isSignInForm);
  };



  return (
    <div className="relative h-screen w-screen">
      <Header />
      <img
        src="https://assets.nflxext.com/ffe/siteui/vlv3/e94073b0-a056-402f-9015-16cb1e7e45c2/web/IN-en-20251110-TRIFECTA-perspective_46e74acc-70aa-4691-988a-dbcf958149d1_large.jpg"
        alt="logo"
        className="absolute top-0 left-0 w-full h-full object-cover -z-10"
      />
      <div className="flex items-center justify-center h-full">
        <form className="w-3/10 p-12 bg-black bg-opacity-80 rounded-lg">
        <h1 className="font-bold text-3xl text-white mb-2 m-4">{isSignInForm ? " Sign In" : " Sign Up"}</h1>
          <input
            type="text"
            placeholder="Email Address"
            className="p-4 m-4 w-full bg-gray-700 text-white rounded"
          />
          {!isSignInForm && (<input
            type="text"
            placeholder="full Name"
            className="p-4 m-4 w-full bg-gray-700 text-white rounded"
          />)}
          <input
            type="password"
            placeholder="Password"
            className="p-4 m-4 w-full bg-gray-700 text-white rounded"
          />
          <button className="p-4 m-4 w-full bg-red-600 text-white rounded hover:bg-red-700">
            {isSignInForm ? " Sign In" : " Sign Up"}
          </button>
          <p className="py-4 m-4 text-white cursor-pointer" onClick={toggleSignInForm}>{isSignInForm ? "New to Netflix ? Sign Up " : " Already registered ? Sign In Now"}</p>
        </form>
      </div>
    </div>
  );
};

export default Login;