import { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, LogOut } from "lucide-react";
import logo from "../assets/vamika-logo.png";

// Background images
import disaster1 from "../assets/disaster1.jpg";
import disaster2 from "../assets/disaster2.jpg";
import disaster3 from "../assets/disaster3.jpg";
import disaster4 from "../assets/disaster4.jpg";

export default function HomePage() {
  const [isOpen, setIsOpen] = useState(false);
  const [weather, setWeather] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);
  const [user, setUser] = useState(null);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const navigate = useNavigate();

  const disasterImages = [disaster1, disaster2, disaster3, disaster4];

  // Background slideshow (smooth fade)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevIndex) => (prevIndex + 1) % disasterImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Weather data
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=Delhi&units=metric&appid=17e67142350d395378e84cd26e6d34df`
        );
        setWeather(response.data);
      } catch (error) {
        console.error("Error fetching weather:", error);
      }
    };
    fetchWeather();
  }, []);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const email = JSON.parse(localStorage.getItem("user"))?.email;

      try {
        // const res = await fetch(`http://localhost:5137/api/get-weather-alerts?lat=${lat}&lon=${lon}&email=${email}`);
        // const data = await res.json();
        // if (data.alert) {
        //   alert(`${data.alert}\nCheck nearby shelters in your email.`);
        // }
      } catch (error) {
        console.error("Weather alert error:", error);
      }
    });
  }, []);

  // User from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      setWelcomeMessage(`Welcome ${parsedUser.name}! How are you today?`);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      {/* Smooth Background Slideshow */}
      <div className="absolute inset-0 w-full h-full z-0">
        {disasterImages.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${index === currentImage ? "opacity-100" : "opacity-0"
              }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}
      </div>

      {/* Navbar */}
      <nav className="bg-red-600 text-white p-4 shadow-lg fixed w-full top-0 z-30 flex justify-between items-center">
        <Link to="/about" className="flex items-center space-x-4 hover:opacity-80 transition-all duration-200">
          <img src={logo} alt="Vamika Logo" className="h-14 w-auto brightness-110 contrast-125" />
          <span className="text-4xl font-bold" style={{ fontFamily: '"Dancing Script", cursive' }}>
            Vamika
          </span>
        </Link>

        {/* Desktop menu */}
        <div className="hidden md:flex space-x-6 text-lg">
          <Link to="/weather" className="hover:text-yellow-300">Weather Alerts</Link>
          <Link to="/history" className="hover:text-yellow-300">Disaster History</Link>
          <Link to="/shelters" className="hover:text-yellow-300">Shelter Homes</Link>
          <Link to="/support" className="hover:text-yellow-300">Support</Link>
          {user ? (
            <>
              <Link to="/profile" className="hover:text-yellow-300">{user.name}</Link>
              <button onClick={handleLogout} className="hover:text-yellow-300"><LogOut /></button>
            </>
          ) : (
            <Link to="/signin" className="hover:text-yellow-300">Sign In</Link>
          )}
        </div>

        {/* Mobile toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>{isOpen ? <X size={28} /> : <Menu size={28} />}</button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden fixed top-20 left-0 w-full bg-red-700 text-white text-lg flex flex-col items-center space-y-4 py-4 z-20 shadow-md">
          <Link to="/weather" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">Weather Alerts</Link>
          <Link to="/history" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">Disaster History</Link>
          <Link to="/shelters" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">Shelter Homes</Link>
          <Link to="/support" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">Support</Link>
          {user ? (
            <>
              <Link to="/profile" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">{user.name}</Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="hover:text-yellow-300">
                Logout
              </button>
            </>
          ) : (
            <Link to="/signin" onClick={() => setIsOpen(false)} className="hover:text-yellow-300">Sign In</Link>
          )}
        </div>
      )}

      {/* Welcome message */}
      {welcomeMessage && (
        <div className="absolute top-40 left-1/2 transform -translate-x-1/2 z-10 px-10 py-6 bg-white/30 backdrop-blur-md rounded-2xl shadow-xl text-white text-center w-11/12 md:w-2/3">
          <h2 className="text-4xl md:text-5xl font-extrabold" style={{ fontFamily: '"Playfair Display", serif' }}>
            {welcomeMessage}
          </h2>
        </div>
      )}

      {/* Hero section */}
      <section className="absolute inset-0 flex flex-col justify-center items-center text-white text-center z-10 mt-40">
        <h1 className="text-6xl md:text-7xl font-bold drop-shadow-lg">Stay Alert</h1>
        <h1 className="text-6xl md:text-7xl font-bold drop-shadow-lg mt-2">Stay Safe</h1>

        {/* Weather data */}
        {weather ? (
          <div className="bg-white/30 backdrop-blur-md p-6 rounded-xl mt-10 shadow-lg">
            <h2 className="text-2xl font-bold text-white">Current Weather</h2>
            <p className="text-white text-lg mt-2">{weather.name}</p>
            <p className="text-white text-lg">
              🌡️ {weather.main.temp}°C | 🌬️ {weather.wind.speed} m/s
            </p>
            <p className="text-white text-md">{weather.weather[0].description.toUpperCase()}</p>
          </div>
        ) : (
          <p className="text-white text-lg mt-4">Loading weather data...</p>
        )}
      </section>
    </div>
  );
}
