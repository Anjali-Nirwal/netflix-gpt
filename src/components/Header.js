import { signOut ,  onAuthStateChanged } from "firebase/auth";
import {useNavigate}  from 'react-router-dom';
import{ auth } from "../utils/firebase.js";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice.js";
import { useEffect } from "react";
import { LOGO, USER_AVATAR } from "../utils/constants.js"


const Header = () => {
const navigate = useNavigate();
const user = useSelector(store=> store.user)
 const dispatch = useDispatch();
const handleSignOut = ()=>{
        signOut(auth).then(() => {
  navigate('/');
}).catch((error) => {
    navigate("/error");
});

    };
useEffect(()=>{
   const unsubscribe = onAuthStateChanged(auth, (user) => {
  if (user) {
  const {uid , email , displayName ,  photoURL} = user;
  dispatch
  (addUser({
    uid: uid ,
     email:email ,
      displayName: displayName ,
       photoURL:photoURL})
      ); navigate("/browse");
  } else {
   dispatch(removeUser());
   navigate("/");
 }
}); 
//unsubscribe when component unmounts
 return ()=> unsubscribe();
     },[]);  
  return (
    <div className="fixed top-0 left-0 w-full bg-gradient-to-b from-black z-20">
      <div className="flex justify-between items-center px-8 py-4">

        {/* Left Logo */}
        <img
          className="w-40"
          src={LOGO}
        />

        {/* Right Side */}
        { user && (<div className="flex items-center gap-3 text-white">
          <img
            className="h-10 w-10"
            // src="/userlogo.png"
            src = {USER_AVATAR}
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
