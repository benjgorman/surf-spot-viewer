import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function SpotPage() {
  const { id } = useParams();
  const [spot, setSpot] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSpot() {
      try {
        const res = await fetch(`http://localhost:4000/api/spots/${id}`);
        const data = await res.json();
        setSpot(data);
      } finally {
        setLoading(false);
      }
    }

    loadSpot();
  }, [id]);

  useEffect(() => {
    async function loadWeather() {
      try {
        const res = await fetch(`http://localhost:4000/api/spots/${id}/weather`);
        const data = await res.json();
        setWeather(data.weather);
      } catch (_) {
        // Ignore weather errors for demo purposes
      }
    }

    loadWeather();
  }, [id]);

  if (loading) return <p className="loading">Loading...</p>;
  if (!spot) return <p className="error">Could not load this surf spot.</p>;

  return (
    <div className="spot-container">
      <h1 className="spot-title">{spot.name}</h1>

      <div className="spot-details">
        <p><strong>Location:</strong> {spot.location}</p>
        <p><strong>Difficulty:</strong> {spot.difficulty}</p>
        <p><strong>Latitude:</strong> {spot.lat}</p>
        <p><strong>Longitude:</strong> {spot.lon}</p>
      </div>

      <h2 className="section-title">Description</h2>
      <p className="spot-description">{spot.description}</p>

      {weather && (
        <div className="weather-section">
          <h2 className="section-title">Weather (from middleware)</h2>

          <p><strong>Wave Height:</strong> {weather.wave_height.join(", ")}</p>
          <p><strong>Wind Speed:</strong> {weather.wind_speed.join(", ")}</p>
        </div>
      )}
    </div>
  );
}
