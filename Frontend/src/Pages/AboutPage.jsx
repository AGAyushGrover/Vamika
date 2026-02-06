import React, { useRef, useState } from "react";
import { Home, Volume2, VolumeX } from "lucide-react";
import logo from "../assets/vamika-logo.png";
import durgaLeft from "../assets/durgaleft.png";
import durgaRight from "../assets/durgaright.png";
import durgaChant from "../assets/mantrachant.mp3";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";

export default function About() {
  const { scrollY } = useScroll();
  const scale = useTransform(scrollY, [0, 300], [1, 0.6]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-red-900 to-black text-white overflow-x-hidden relative">

      {/* Audio element */}
      <audio ref={audioRef} src={durgaChant} loop />

      {/* Fixed Mantra at the top */}
      <div className="fixed top-5 left-0 w-full bg-black/70 backdrop-blur-md z-40 py-2 md:py-4">
        <div className="text-center">
          <p className="text-sm md:text-3xl text-pink-300 font-semibold tracking-wider animate-pulse px-2 md:px-4">
            || सर्व मंगल मांगल्ये शिवे सर्वार्थ साधिके,
          </p>
          <p className="text-sm md:text-3xl text-pink-300 font-semibold tracking-wider animate-pulse px-2 md:px-4">
            शरण्ये त्र्यम्बके गौरी नारायणी नमोस्तुते ||
          </p>
        </div>
      </div>

      {/* Home Icon */}
      <Link
        to="/"
        className="absolute top-6 left-6 text-white text-3xl hover:text-yellow-300 transition-all z-50"
        title="Go to Home"
      >
        <Home size={50} className="text-red-600" />
      </Link>

      {/* Floating Images and Logo */}
      <motion.div
        className="flex flex-col items-center justify-center min-h-[80vh] md:min-h-screen space-y-6 relative mt-36 px-2"
        style={{ scale, opacity }}
      >
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 px-4">
          <motion.img
            src={durgaLeft}
            alt="Goddess Durga Left"
            className="w-32 h-32 md:w-44 md:h-44 object-contain"
            initial={{ y: -10 }}
            animate={{ y: 10 }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 3,
              ease: "easeInOut",
            }}
          />

          <motion.img
            src={logo}
            alt="Vamika Logo"
            className="w-48 h-48 md:w-72 md:h-72 object-contain"
            initial={{ y: -20 }}
            animate={{ y: 20 }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 2,
              ease: "easeInOut",
            }}
          />

          <motion.img
            src={durgaRight}
            alt="Goddess Durga Right"
            className="w-32 h-32 md:w-44 md:h-44 object-contain"
            initial={{ y: 10 }}
            animate={{ y: -10 }}
            transition={{
              repeat: Infinity,
              repeatType: "mirror",
              duration: 3,
              ease: "easeInOut",
            }}
          />
        </div>

        {/* Welcome Text */}
        <h1 className="text-3xl md:text-5xl font-bold font-serif text-center leading-snug px-4">
          <span>🙏 Namaste 🙏</span>
          <br />
          <span>"We are here to protect, serve, and support."</span>
          <br />
          <span>We Are Team Vamika</span>
        </h1>

        {/* Scroll Down Indicator */}
        <motion.div
          className="text-center mt-8 text-yellow-300 animate-bounce cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
        >
          ↓ Scroll Down ↓
        </motion.div>
      </motion.div>

      {/* Play/Pause Audio Button - Fixed Bottom Right */}
      <button
        onClick={toggleAudio}
        className="fixed bottom-6 right-6 z-50 bg-black/70 backdrop-blur-md border border-pink-400 text-white p-3 rounded-full hover:bg-pink-700 transition-all"
        title={isPlaying ? "Pause Chant" : "Play Chant"}
      >
        {isPlaying ? <Volume2 size={28} /> : <VolumeX size={28} />}
      </button>

      {/* Scroll-reveal Section */}
      <section className="px-6 md:px-24 py-16 space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-yellow-300">What does "Vamika" mean?</h2>
          <p className="text-lg mt-4">
            "वामिका" नाम का अर्थ "देवी दुर्गा" या "शिव की अर्धांगिनी" यानी माता पार्वती होता है, जो देवी दुर्गा का एक विशेषण भी है |
          </p>
          <p className="text-lg mt-2">
            Vamika is another name for the divine goddess Durga — the embodiment of strength, protection, and resilience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-pink-300">The Power Behind the Name</h2>
          <p className="mt-4 text-lg">
            Just like the goddess, our platform stands as a shield against disasters — forewarning, guiding, and
            protecting communities in their most vulnerable moments. We are the guardians of hope, the beacons of
            resilience, and the voices of those who need to be heard. Just as our fierce goddess protects her devotees,
            we strive to safeguard the lives and livelihoods of those we serve.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl md:text-3xl font-semibold text-purple-300">Our Mission</h2>
          <p className="mt-4 text-lg">
            To create a safer tomorrow by connecting real-time alerts, shelters, and support in one powerful,
            user-friendly platform. We aim to empower communities with the knowledge and resources they need to
            overcome adversity and thrive.
          </p>
        </motion.div>
      </section>
    </div>
  );
}
