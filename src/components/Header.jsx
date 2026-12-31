import { useEffect } from "react";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { auth } from "../utils.js/firebase";
import { addUser, removeUser } from "../utils.js/userSlice";
import { NETFLIX_LOGO_URL, NETFLIX_URL, USER_AVATAR } from "../utils.js/constants";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);

  const handleSignOut = () => {
    signOut(auth).catch(() => {
      navigate("/error");
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(addUser({ uid, email, displayName, photoURL }));
        navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    return () => unsubscribe();
  }, [dispatch, navigate]);

  return (
    <div className="absolute top-0 left-0 w-full px-8 py-4 bg-gradient-to-b from-black z-10 flex justify-between items-center">
      <img
        className="w-44"
        src={NETFLIX_URL}
        alt="netflix-logo"
      />

      {user && (
        <div className="flex items-center gap-3 p-2">
          <img
            className="h-10 w-10 rounded"
            src={
              user?.photoURL ||
              USER_AVATAR
            }
            alt="user-icon"
          />
          <button
            onClick={handleSignOut}
            className="font-bold text-white cursor-pointer hover:underline"
          >
            (Sign Out)
          </button>
        </div>
      )}
    </div>
  );
};

export default Header;
