import Tick from "./Assets/verified.png";
import logo from "./Assets/Technisanct-white 3.png";
import falcon from "./Assets/falconfeeds-logo-alt2.png";
import google from "./Assets/Clip path group.png";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/auth";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await login({ email, password });

      if (res.message === "success" && res.data?.token) {
        localStorage.setItem("token", res.data.token);

        // Show loading page first
        navigate("/loading");

        // Redirect to dashboard after 2s
        setTimeout(() => {
          navigate("/dashboard");
        }, 2000);
      } else {
        alert(res.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };


  return (
  <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
    <div className="grid w-full max-w-6xl min-h-[700px] grid-cols-1 md:grid-cols-2 bg-[#0f172a] shadow-lg overflow-hidden">
    
    {/* LEFT SIDE (hidden on mobile) */}
    <div className="hidden md:flex flex-col justify-between p-12 text-white bg-black">
      <h1 className="flex items-center gap-2 text-2xl font-bold">
        <img src={falcon} alt="Falcon Feeds" className="h-8" />
        FALCONFEEDS<span className="text-red-500">.</span>IO
      </h1>
      <p className="mt-10 text-4xl font-bold leading-snug">
        Hunt, Identify and <br />
        <span className="text-green-500">Act</span> on{" "}
        <span className="text-red-500">threats</span> before <br />
        they can harm you<span className="text-red-500">.</span>
      </p>

      <ul className="mt-12 space-y-4 text-lg">
        <li className="flex items-center">
          <img src={Tick} alt="" className="w-5 h-5 mr-3" />
          <span>Comprehensive threat actor directory</span>
        </li>
        <li className="flex items-center">
          <img src={Tick} alt="" className="w-5 h-5 mr-3" />
          <span>Constantly updated threat feeds</span>
        </li>
        <li className="flex items-center">
          <img src={Tick} alt="" className="w-5 h-5 mr-3" />
          <span>Safe source for tracking actors & campaigns</span>
        </li>
        <li className="flex items-center">
          <img src={Tick} alt="" className="w-5 h-5 mr-3" />
          <span>Data funnelled from all parts of the internet</span>
        </li>
      </ul>

      <div className="mt-12">
        <p className="text-sm text-gray-400">Powered by</p>
        <img src={logo} alt="Technisanct" className="h-5 mt-2" />
      </div>
    </div>

    {/* RIGHT SIDE (always visible) */}
    <div className="flex items-center justify-center p-6 sm:p-12 bg-[#171717]">
      <div className="w-full max-w-sm">
        <h2 className="mb-2 text-2xl font-bold text-white">Sign in</h2>
        <p className="mb-10 text-sm text-gray-400">
          View latest updates and developments in CTI
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block mb-2 text-sm text-gray-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-600 rounded-md text-white placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-sm text-gray-400">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-600 rounded-md text-white placeholder-gray-400"
              required
            />
          </div>

          <div className="flex justify-start">
            <a href="#" className="text-sm text-green-400 hover:underline">
              Forgot password?
            </a>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-2 font-semibold text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            {isLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-600"></div>
          <span className="mx-4 text-sm text-gray-400">OR</span>
          <div className="flex-grow border-t border-gray-600"></div>
        </div>

        {/* Google Button */}
        <button className="flex items-center justify-center w-full py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
          <img src={google} alt="Google" className="w-5 h-5 mr-2" />
          Continue with Google
        </button>

        {/* Signup Link */}
        <p className="mt-6 text-sm text-center text-gray-400">
          Don’t have an account?{" "}
          <a href="/signup" className="text-green-500 hover:underline">
            Sign up
          </a>
        </p>
      </div>
    </div>
  </div>
</div>

  );
};

export default Login;
