import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { motion } from "framer-motion";

export default function SupportPage() {
  const [email, setEmail] = useState("");
  const [issue, setIssue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // const response = await fetch("/api/send-support-query", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify({ email, issue }),
      // });

      // const data = await response.json();

      const response = { ok: true };
      const data = {};

      if (response.ok) {
        setSubmitted(true); // This will display the success message
      } else {
        setError(data.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Failed to send query. Please check your internet or try later.");
      console.error("Error sending support query:", err);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white p-6">
      <motion.div
        animate={{ opacity: [0.8, 1, 0.8] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        className="absolute inset-0 bg-opacity-40 blur-xl pointer-events-none"
      />
      <Link to="/" className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg">
        <Home size={28} className="text-gray-800" />
      </Link>

      <div className="bg-white/20 backdrop-blur-md p-10 rounded-xl shadow-lg max-w-lg text-center">
        <h1 className="text-4xl font-bold mb-4">Support & Help</h1>
        <p className="text-lg mb-6">
          If you are facing any issues or have any concerns regarding our website,
          please reach out to us. Fill in the form below and we will get back to you
          as soon as possible.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full p-3 rounded-lg text-gray-900"
            />
            <textarea
              placeholder="Describe your issue..."
              value={issue}
              onChange={(e) => setIssue(e.target.value)}
              required
              className="w-full p-3 rounded-lg text-gray-900"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 rounded-lg transition duration-300"
            >
              Submit
            </button>
            {error && <p className="text-red-200 font-semibold">{error}</p>}
          </form>
        ) : (
          <div className="text-xl font-semibold text-green-300">
            Thank you! We'll get back to you soon.
          </div>
        )}
      </div>
    </div>
  );
}
