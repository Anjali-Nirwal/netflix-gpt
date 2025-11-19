import { signOut } from "firebase/auth";
import {useNavigate}  from 'react-router-dom';
import{ auth } from "../utils/firebase.js";
import { useSelector } from "react-redux";

const Header = () => {
    const navigate = useNavigate();
    const user = useSelector(store=> store.user)

    const handleSignOut = ()=>{
        signOut(auth).then(() => {
  navigate('/');
}).catch((error) => {
    navigate("/error");
});

    }
  return (
    <div className="fixed top-0 left-0 w-full bg-gradient-to-b from-black z-20">
      <div className="flex justify-between items-center px-8 py-4">

        {/* Left Logo */}
        <img
          className="w-40"
          src="https://loodibee.com/wp-content/uploads/Netflix-logo.png"
          alt="logo"
        />

        {/* Right Side */}
        { user && (<div className="flex items-center gap-3 text-white">
          <img
            className="h-10 w-10"
            // src="/userlogo.png"
            src = {user?.photoURL}
            alt="user"
          />
          <button onClick={handleSignOut} className="hover:underline font-bold
            text-black bg-red-500 cursor-pointer">Sign Out</button>
        </div>)}
      </div>  
    </div>
  );
};

export default Header;
