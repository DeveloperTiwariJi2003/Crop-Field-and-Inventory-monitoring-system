import React, { useState } from "react";

const Dashboard = ({ onAddCrop, idealStock }) => {
  const [crop, setCrop] = useState("Apple");
  const [quantity, setQuantity] = useState(0);
  const [storageTime, setStorageTime] = useState(1);

  return (
    <div>
      <h2>🌾 Plant Crops</h2>
      <div className="form">
        <label>Crop:</label>
        <select value={crop} onChange={(e) => setCrop(e.target.value)}>
          {Object.keys(idealStock).map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <label>Quantity:</label>
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <label>Storage Duration (months):</label>
        <input
          type="number"
          value={storageTime}
          onChange={(e) => setStorageTime(e.target.value)}
        />

        <button onClick={() => onAddCrop(crop, Number(quantity), Number(storageTime))}>
          Book Storage
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
