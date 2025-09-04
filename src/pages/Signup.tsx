import { useState } from 'react'
import Tick from './Assets/verified.png'
import logo from './Assets/Technisanct-white 3.png'
import falcon from './Assets/falconfeeds-logo-alt2.png'
import google from './Assets/Clip path group.png'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [agree, setAgree] = useState(false)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  // Password rules
  const passwordChecks = {
    length: password.length >= 8,
    number: /\d/.test(password),
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>_\-+=~]/.test(password),
  }
  const allValid = Object.values(passwordChecks).every(Boolean)

  const handleSignup = async (e) => {
  e.preventDefault(); // prevent page reload
  if (!allValid || !agree) return;

  setLoading(true);
  try {
    const res = await fetch("https://Integrite.dev/falcon/public/test/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName, lastName, email, password }),
    });

    if (!res.ok) {
      throw new Error("Signup failed");
    }

    alert("✅ Account created successfully! Please login.");
    navigate("/"); // redirect after success
  } catch (err) {
    alert("❌ Signup failed. Try again.");
    console.error(err);
  } finally {
    setLoading(true);
  }
};

  const showPasswordRules = () => {
    alert(`
• Must be at least 8 characters
• Must contain at least 1 number
• Must contain at least 1 lowercase letter
• Must contain at least 1 uppercase letter
• Must contain at least 1 special character`)
  }

  return (
  <div className="flex items-center justify-center min-h-screen bg-[#0f172a] px-4">
    <div className="grid w-full max-w-6xl min-h-[700px] grid-cols-1 md:grid-cols-2 bg-[#0f172a] shadow-lg overflow-hidden rounded-lg">
    {/* LEFT SIDE */}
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


    {/* RIGHT SIDE */}
    <div className="flex items-center justify-center p-6 md:p-12 bg-[#171717]">
      <div className="w-full max-w-sm">
        <h2 className="mb-2 text-xl md:text-2xl font-bold text-white">Sign up for free</h2>
        <p className="mb-6 md:mb-10 text-xs md:text-sm text-gray-400">
          Get started right away, no credit card required!
        </p>

        <form onSubmit={handleSignup} className="space-y-4 md:space-y-6">
          <div className="flex flex-col md:flex-row gap-2">
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full md:w-1/2 p-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:outline-none text-gray-400"
            />
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full md:w-1/2 p-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:outline-none text-gray-400"
            />
          </div>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg bg-neutral-800 border border-neutral-700 focus:outline-none text-gray-400"
          />

          <input
            type="password"
            placeholder="Password"
            onClick={showPasswordRules}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg bg-neutral-800 border border-gray-700 focus:outline-none hover:border-red-700 text-gray-400"
          />

          <label className="flex flex-wrap items-center text-xs md:text-sm cursor-pointer leading-relaxed">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mr-2 w-4 h-4 accent-green-600"
            />
            <span className="text-white">
              Creating an account means you’re okay with our {" "}
            </span>
            <a href="#" className="text-blue-400 hover:underline">Terms of Service</a>
            <span className="text-white"> and </span>
            <a href="#" className="text-blue-400 hover:underline">Privacy Policy</a>
            <span className="text-white">.</span>
          </label>

          <button
            type="submit"   
            disabled={!allValid || !agree || loading}
            className={`w-full py-3 rounded-lg font-medium transition text-white ${
            allValid && agree && !loading
            ? "bg-green-600 hover:bg-green-700"
            : "bg-green-600"
            }`}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow border-t border-gray-600"></div>
          <span className="mx-2 md:mx-4 text-xs md:text-sm text-gray-400">OR</span>
          <div className="flex-grow border-t border-gray-600"></div>
        </div>

        {/* Google Button */}
        <button className="flex items-center justify-center w-full py-2 font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
          <img src={google} alt="Google" className="w-4 h-4 md:w-5 md:h-5 mr-2" />
          Continue with Google
        </button>
      </div>
    </div>
  </div>
</div>
  )
}

export default Signup
