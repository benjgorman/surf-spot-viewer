import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [spots, setSpots] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/spots")
      .then(res => res.json())
      .then(data => setSpots(data));
  }, []);

  if (spots.length === 0) {
    return (
      <div className="surf-container empty">
        <h1>Surf Spots</h1>
        <p>Can't find any surf spots — looks like our server has gone for a surf...</p>
      </div>
    );
  }

  return (
    <div className="surf-container">
      <h1>Surf Spots</h1>

      <ul className="spot-list">
        {spots.map(s => (
          <li key={s.id} className="spot-item">
            <Link to={`/spots/${s.id}`} className="spot-link">
              {s.name} — {s.location}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
