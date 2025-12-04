import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import spotsData from "../data/surfSpots.json";

export default function HomePage() {
  const [spots, setSpots] = useState([]);

  useEffect(() => {
    setSpots(spotsData);
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h1>LOCAL Surf Spots (NO API)</h1>

      <ul>
        {spots.map(s => (
          <li key={s.id} style={{ marginBottom: "1rem" }}>
            <Link to={`/spots/${s.id}`} style={{ fontSize: "1.2rem" }}>
              {s.name} — {s.location}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
