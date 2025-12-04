import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";

import spotsData from "../data/surfSpots.json";

export default function SpotPage() {
  const { id } = useParams();
  const [spot, setSpot] = useState(null);

  // Fetch basic spot details
  useEffect(() => {
    const spot = spotsData.find(s => s.id == id);
    setSpot(spot);
  }, [id]);

  if (!spot) return <p style={{ padding: "2rem" }}>Loading...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h1>LOCAL {spot.name} (NO API)</h1>

      <p><strong>Location:</strong> {spot.location}</p>
      <p><strong>Difficulty:</strong> {spot.difficulty}</p>
      <p><strong>Latitude:</strong> {spot.lat}</p>
      <p><strong>Longitude:</strong> {spot.lon}</p>

      <h2>Description</h2>
      <p>{spot.description}</p>
    </div>
  );
}
