import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { motion } from "framer-motion";

import rainVideo from "../assets/rainy.mp4";
import windVideo from "../assets/windy.mp4";
import humidityVideo from "../assets/humidity.mp4";

export default function WeatherAlerts() {
  const [greeting, setGreeting] = useState("Good Day");
  const [temperature, setTemperature] = useState(null);
  const [windSpeed, setWindSpeed] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [rainfall, setRainfall] = useState(null);
  const [warning, setWarning] = useState("");
  const [hovered, setHovered] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning ☀️");
    } else if (hour < 17) {
      setGreeting("Good Afternoon 🌤️");
    } else {
      setGreeting("Good Evening 🌙");
    }
  }, []);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const apiKey = "17e67142350d395378e84cd26e6d34df"; // Replace with your OpenWeatherMap API key
        const response = await fetch("https://ipapi.co/json/");
        const location = await response.json();
        const city = location.city;

        const weatherRes = await fetch(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        const data = await weatherRes.json();

        setTemperature(data.main.temp);
        setWindSpeed(data.wind.speed);
        setHumidity(data.main.humidity);
        setRainfall(data.rain ? data.rain["1h"] || 0 : 0);

        if (data.wind.speed > 50) {
          setWarning("⚠️ High Wind Alert! Stay Safe.");
        } else if (data.weather[0].main === "Rain") {
          setWarning("☔ Heavy Rain Warning! Carry an Umbrella.");
        } else {
          setWarning("");
        }
      } catch (error) {
        console.error("Error fetching weather data:", error);
      }
    };

    fetchWeather();
  }, []);

  const renderVideo = () => {
    if (hovered === "rain") return rainVideo;
    if (hovered === "wind") return windVideo;
    if (hovered === "humidity") return humidityVideo;
    return null;
  };

  const isDay = greeting !== "Good Evening 🌙";

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center">
      <div
        className={`absolute inset-0 transition-all duration-1000 z-0 ${isDay
            ? "bg-gradient-to-b from-blue-300 to-blue-500"
            : "bg-gradient-to-b from-gray-800 to-black"
          }`}
      />

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className={`absolute w-32 h-32 rounded-full z-10 ${isDay ? "bg-yellow-300" : "bg-gray-300"
          } shadow-xl`}
        style={{
          top: "10%",
          left: "75%",
          filter: isDay ? "blur(2px)" : "blur(3px)",
          opacity: 0.9,
        }}
      />

      {hovered && (
        <video
          src={renderVideo()}
          autoPlay
          loop
          muted
          className="absolute inset-0 object-cover w-full h-full z-10 opacity-80 pointer-events-none"
        />
      )}

      <div className="z-20 text-white text-center px-4">
        <h1 className="text-6xl font-semibold mb-2">{greeting}</h1>
        <p className="text-3xl mt-2 opacity-90">Current Weather Conditions</p>

        {warning && (
          <div className="bg-red-600 text-white text-2xl font-bold p-4 mt-4 rounded-lg">
            {warning}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-3xl text-center">
          <div
            className="bg-blue-500 p-4 rounded-lg shadow-md"
            onMouseEnter={() => setHovered("temperature")}
            onMouseLeave={() => setHovered("")}
          >
            <h2 className="text-xl font-bold">Temperature 🌡️</h2>
            <p className="text-2xl">{temperature}°C</p>
          </div>

          <div
            className="bg-green-500 p-4 rounded-lg shadow-md"
            onMouseEnter={() => setHovered("wind")}
            onMouseLeave={() => setHovered("")}
          >
            <h2 className="text-xl font-bold">Wind 💨</h2>
            <p className="text-2xl">{windSpeed} km/h</p>
          </div>

          <div
            className="bg-yellow-500 p-4 rounded-lg shadow-md"
            onMouseEnter={() => setHovered("humidity")}
            onMouseLeave={() => setHovered("")}
          >
            <h2 className="text-xl font-bold">Humidity 💧</h2>
            <p className="text-2xl">{humidity}%</p>
          </div>

          <div
            className="bg-purple-500 p-4 rounded-lg shadow-md"
            onMouseEnter={() => setHovered("rain")}
            onMouseLeave={() => setHovered("")}
          >
            <h2 className="text-xl font-bold">Rainfall ☔</h2>
            <p className="text-2xl">{rainfall} mm</p>
          </div>
        </div>
      </div>

      <Link to="/" className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg z-30">
        <Home size={28} className="text-gray-800" />
      </Link>
    </div>
  );
}
