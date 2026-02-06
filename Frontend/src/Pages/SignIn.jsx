import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Home, Eye, EyeOff } from "lucide-react";

// Import images for background slideshow
import bg1 from "../assets/disaster1.jpg";
import bg2 from "../assets/disaster2.jpg";
import bg3 from "../assets/disaster3.jpg";
import bg4 from "../assets/disaster4.jpg";

export default function SignIn() {
  const images = [bg1, bg2, bg3, bg4];
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSignIn = async (e) => {
    e.preventDefault();
    setMessage(""); // Clear previous messages
    setLoading(true);

    try {
      // Simulate login for now as backend is removed
      // const res = await fetch("http://localhost:5173/api/signin", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email, password }),
      // });

      // const data = await res.json();
      // console.log("Response Data:", data);

      const mockUser = { name: "Test User", email: email }; // Dummy user
      const res = { ok: true };
      const data = { user: mockUser };

      if (res.ok) {
        setMessage("✅ Login successful! Redirecting...");
        localStorage.setItem("user", JSON.stringify(data.user));

        setTimeout(() => {
          navigate("/"); // Redirect to Dashboard instead of Homepage
        }, 2000);
      } else {
        setMessage(`❌ ${data.message || "Invalid credentials."}`);
      }
    } catch (err) {
      console.error("Network Error:", err);
      setMessage("⚠️ Login failed due to a network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image with Transition */}
      <div
        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${fade ? "opacity-100" : "opacity-0"
          }`}
        style={{ backgroundImage: `url(${images[currentImage]})` }}
      ></div>

      {/* Home Button */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-10 bg-white p-3 rounded-full shadow-lg hover:bg-gray-300 transition"
      >
        <Home size={28} className="text-gray-800" />
      </Link>

      {/* Sign In Box */}
      <div className="absolute inset-0 flex justify-center items-center">
        <form
          onSubmit={handleSignIn}
          className="bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-lg w-96 text-center animate-slide-in z-10"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Sign In</h2>

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full p-3 mb-3 bg-white/50 rounded-lg text-gray-900 focus:outline-none"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full p-3 pr-10 mb-4 bg-white/50 rounded-lg text-gray-900 focus:outline-none"
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-gray-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          <button
            type="submit"
            className={`w-full py-3 rounded-lg font-semibold transition ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"
              } text-white`}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {message && (
            <p className="mt-4 text-white font-semibold bg-gray-800 p-2 rounded-lg animate-fade-in">
              {message}
            </p>
          )}

          <p className="mt-4 text-white">
            Don't have an account?{" "}
            <Link to="/signup" className="font-semibold underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>

      {/* Animation for Slide-in and Fade-in Effects */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-in {
          animation: slideIn 1s ease-in-out forwards;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
