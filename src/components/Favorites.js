import React from "react";

export default function Favorites({ favorites, onSelect, onRemove }) {
  return (
    <div className="favorites">
      <h3>Favorites</h3>
      {favorites.length === 0 && <p>No favorite cities yet</p>}
      <ul>
        {favorites.map((city, idx) => (
          <li key={idx}>
            <span onClick={() => onSelect(city)}>{city}</span>
            <button onClick={() => onRemove(city)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
