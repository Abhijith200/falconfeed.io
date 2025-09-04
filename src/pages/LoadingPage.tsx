import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoadingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localStorage.getItem("token")) {
        navigate("/dashboard");
      } else {
        navigate("/login");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col h-screen bg-black text-white items-center justify-center px-4 text-center">
      <p className="text-xs sm:text-sm text-gray-400 mb-2">Logging you into</p>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-widest mb-2">
        FALCON FEEDS
      </h1>
      <p className="text-gray-500 text-xs sm:text-sm md:text-base">
        Cyber Threat Intelligence Platform
      </p>
    </div>
  );
};

export default LoadingPage;
