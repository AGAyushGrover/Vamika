import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import DisasterHistory from "./Pages/DisasterHistory";
import SignIn from "./Pages/SignIn";
import SignUp from "./Pages/SignUp";
import WeatherAlerts from "./Pages/WeatherAlerts";
import Support from "./Pages/Support";
import Profile from "./Pages/Profile";
import ShelterHomes from "./Pages/ShelterHomes";
import AboutPage from "./Pages/AboutPage"; // Adjust the path based on your folder structure
import Footer from "./Components/Footer";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/history" element={<DisasterHistory />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signUp" element={<SignUp />} />
        <Route path="/weather" element={<WeatherAlerts />} />
        <Route path="/support" element={<Support />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/shelters" element={<ShelterHomes />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
