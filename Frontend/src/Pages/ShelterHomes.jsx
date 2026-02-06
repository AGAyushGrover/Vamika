import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { FaBed, FaUtensils, FaPaw, FaSearchLocation } from 'react-icons/fa';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { FaHome } from 'react-icons/fa'; // Make sure this is imported

// Custom icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const ShelterHomesPage = () => {
  const [shelters, setShelters] = useState([]);
  const [currentLocation, setCurrentLocation] = useState([28.6139, 77.2090]); // Default: New Delhi

  useEffect(() => {
    // fetch('http://localhost:3000/api/shelters/get-shelters')
    //   .then(res => res.json())
    //   .then(data => {
    //     const formattedShelters = data.map(shelter => ({
    //       id: shelter.id,
    //       name: shelter.name,
    //       address: shelter.address,
    //       city: shelter.city,
    //       location: [parseFloat(shelter.lat), parseFloat(shelter.lon)],
    //       distance: "N/A", // You can add distance calc later if needed
    //       services: ['beds', 'food'], // You can expand this if your DB has service info
    //     }));
    //     setShelters(formattedShelters);
    //   })
    //   .catch(error => console.error('Error fetching shelters:', error));

    const dummyShelters = [
      {
        id: 1,
        name: "Shelter A",
        address: "123 Main St",
        city: "Delhi",
        location: [28.6139, 77.2090], // Near Cannaught Place
        distance: "2 km",
        services: ["beds", "food"],
      },
      {
        id: 2,
        name: "Shelter B",
        address: "456 Side St",
        city: "Delhi",
        location: [28.5355, 77.3910], // Noida sector
        distance: "5 km",
        services: ["beds", "pets"],
      },
    ];
    setShelters(dummyShelters);
  }, []);


  const handleUseLocation = () => {
    navigator.geolocation.getCurrentPosition((pos) => {
      const { latitude, longitude } = pos.coords;
      setCurrentLocation([latitude, longitude]);
    });
  };

  return (
    <div className="flex flex-col h-screen w-full">
      {/* Header */}

      <header className="bg-red-600 text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FaHome
            className="cursor-pointer text-white hover:text-gray-200"
            size={20}
            onClick={() => window.location.href = '/'}
          />
          <h1 className="text-2xl font-bold">Find a Shelter Near You</h1>
        </div>
        <p className="text-sm">Emergency Hotline: 112</p>
      </header>


      {/* Main layout */}
      <div className="flex flex-1 flex-col md:flex-row">
        {/* Left Panel */}
        <div className="md:w-2/5 bg-white p-4 overflow-y-auto">
          {/* Search */}
          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              placeholder="Enter your address or city"
              className="w-full border px-3 py-2 rounded-md"
            />
            <button onClick={handleUseLocation} title="Use Current Location">
              <FaSearchLocation size={24} className="text-red-600" />
            </button>
          </div>

          {/* Filters */}
          <div className="mb-4">
            <h3 className="font-semibold mb-2">Filters</h3>
            <div className="flex flex-wrap gap-2">
              <button className="bg-red-100 text-red-600 px-3 py-1 rounded">Family</button>
              <button className="bg-red-100 text-red-600 px-3 py-1 rounded">Women</button>
              <button className="bg-red-100 text-red-600 px-3 py-1 rounded">Youth</button>
              <button className="bg-red-100 text-red-600 px-3 py-1 rounded">Pets Allowed</button>
            </div>
          </div>

          {/* List */}
          {shelters.map((shelter) => (
            <div key={shelter.id} className="border p-4 rounded-lg shadow mb-4">
              <h2 className="text-lg font-bold">{shelter.name}</h2>
              <p className="text-sm text-gray-600">{shelter.distance} • {shelter.address}</p>
              <div className="flex gap-2 mt-2 text-red-600">
                {shelter.services.includes('beds') && <FaBed title="Beds available" />}
                {shelter.services.includes('food') && <FaUtensils title="Meals provided" />}
                {shelter.services.includes('pets') && <FaPaw title="Pets allowed" />}
              </div>
              <button className="mt-2 text-red-600 underline text-sm">View Details</button>
            </div>
          ))}
        </div>

        {/* Map Panel */}
        <div className="md:w-3/5 h-96 md:h-full">
          <MapContainer center={currentLocation} zoom={13} className="h-full w-full">
            <TileLayer
              attribution='&copy; OpenStreetMap contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {shelters.map((shelter) => (
              <Marker position={shelter.location} key={shelter.id}>
                <Popup>
                  <strong>{shelter.name}</strong><br />
                  {shelter.address}
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default ShelterHomesPage;
