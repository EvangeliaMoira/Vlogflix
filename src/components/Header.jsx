import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="py-5 px-16 bg-black text-gray-900 p-4 flex justify-between items-center shadow">
      <h1 onClick={() => navigate("/")}
  className="cursor-pointer text-5xl md:text-3xl font-extrabold leading-tight md:leading-snug
             bg-gradient-to-r from-red-500 via-pink-500 to-purple-500
             text-transparent bg-clip-text
             cursor-pointer transition-transform duration-200 hover:scale-105">
       VlogFlix 
      </h1>
      <button 
        onClick={() => navigate("/signup")}
        className="cursor-pointer px-5 py-2 rounded-lg bg-gradient-to-r from-red-500 via-pink-500 to-purple-500 text-white font-bold text-md hover:from-red-700 hover:via-pink-700 hover:to-purple-700 transition-all duration-300 ease-in-out"
      >
        Sign In
      </button>
    </header>
  );
}

export default Header;
