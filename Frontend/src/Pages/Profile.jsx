import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Home, Key, Edit3 } from "lucide-react";

export default function UserDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [editDetails, setEditDetails] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    confirmPassword: ""
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user"));
    if (!userData) {
      navigate("/signin");
    } else {
      setUser(userData);
      setFormData({
        ...formData,
        name: userData.name,
        phone: userData.phone,
        address: userData.address || "",
        city: userData.city || "",
        state: userData.state || "",
        country: userData.country || ""
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/signin");
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      // const res = await fetch("http://localhost:3000/api/change-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: user.email, newPassword }),
      // });
      // const data = await res.json();

      const res = { ok: true };
      const data = {};

      if (res.ok) {
        setMessage("✅ Password changed successfully!");
        setShowChangePassword(false);
      } else {
        setMessage(`❌ ${data.message || "Failed to update password."}`);
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("⚠️ Network error. Please try again.");
    }
  };

  const handleUpdateDetails = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      // const res = await fetch("http://localhost:5137/api/update-details", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email: user.email, ...formData }),
      // });
      // const data = await res.json();

      const res = { ok: true };
      const data = { user: { ...user, ...formData } };

      if (res.ok) {
        setMessage("✅ Details updated successfully!");
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        setEditDetails(false);
      } else {
        setMessage(`❌ ${data.message || "Update failed."}`);
      }
    } catch (err) {
      console.error("Error:", err);
      setMessage("⚠️ Network error. Please try again.");
    }
  };

  if (!user) return <p className="text-center mt-20 text-xl">Loading...</p>;

  return (
    <div className="flex justify-center items-center h-screen bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 relative">

      {/* Home Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 bg-white p-3 rounded-full shadow-lg hover:bg-gray-300 transition"
      >
        <Home size={28} className="text-gray-800" />
      </button>

      <div className="bg-white p-8 rounded-3xl shadow-lg text-center max-w-md w-full animate-fade-in">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Welcome, {user.name}! 🎉</h1>

        {!editDetails ? (
          <>
            <div className="bg-gray-100 p-4 rounded-lg shadow-md mb-4 text-left">
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Phone:</strong> {user.phone}</p>
              <p><strong>Address:</strong> {user.address || "Not added"}</p>
              <p><strong>City:</strong> {user.city || "Not added"}</p>
              <p><strong>State:</strong> {user.state || "Not added"}</p>
              <p><strong>Country:</strong> {user.country || "Not added"}</p>
            </div>

            <button
              onClick={() => setEditDetails(true)}
              className="bg-yellow-500 text-white py-2 px-4 rounded-full flex items-center gap-2 mb-3 hover:bg-yellow-600"
            >
              <Edit3 size={18} /> Edit Details
            </button>
          </>
        ) : (
          <form onSubmit={handleUpdateDetails} className="space-y-3 text-left">
            <input
              type="text"
              placeholder="Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
              required
            />
            <input
              type="tel"
              placeholder="Phone"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
              required
            />
            <input
              type="text"
              placeholder="Address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
            />
            <input
              type="text"
              placeholder="City"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
            />
            <input
              type="text"
              placeholder="State"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
            />
            <input
              type="text"
              placeholder="Country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
            />
            <input
              type="password"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full p-2 bg-gray-100 rounded"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setEditDetails(false)}
              className="w-full bg-gray-500 text-white py-2 rounded hover:bg-gray-600 mt-2"
            >
              Cancel
            </button>
          </form>
        )}

        <button
          onClick={() => setShowChangePassword(!showChangePassword)}
          className="bg-blue-600 text-white py-2 px-6 rounded-full flex items-center justify-center gap-2 mt-4 hover:bg-blue-700"
        >
          <Key size={20} /> Change Password
        </button>

        {showChangePassword && (
          <form onSubmit={handleChangePassword} className="mt-4">
            <input
              type="password"
              placeholder="New Password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full p-3 mb-3 bg-gray-200 rounded-lg focus:outline-none"
              required
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Update Password
            </button>
          </form>
        )}

        {message && (
          <p className="mt-4 text-white font-semibold bg-gray-800 p-2 rounded-lg">{message}</p>
        )}

        <button
          onClick={handleLogout}
          className="bg-red-600 text-white py-3 px-6 rounded-full font-semibold hover:bg-red-700 flex items-center gap-2 mt-4"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </div>
  );
}

