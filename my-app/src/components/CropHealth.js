import React, { useEffect, useState } from "react";

const fakeDiseases = {
  Tomato: "Blight detected on Tomato. Suggest spraying organic fungicide.",
  Potato: "Rot spotted on Potato. Consider rotating crop.",
  Corn: "Worm infestation on Corn. Use recommended pesticide.",
  Apple: "Mold detected on Apple. Remove infected fruits immediately.",
  Grape: "Powdery mildew on Grape. Use sulfur spray.",
};

const CropHealth = ({ warehouse }) => {
  const [detected, setDetected] = useState([]);

  useEffect(() => {
    // Simulate automatic detection
    const bookedCrops = [...new Set(warehouse.map((entry) => entry.crop))];

    const randomDetections = bookedCrops
      .filter(() => Math.random() < 0.5)
      .map((crop) => fakeDiseases[crop]);

    setDetected(randomDetections);
  }, [warehouse]);

  return (
    <div>
      <h2>🦠 Crop Health Detection</h2>
      {detected.length === 0 ? (
        <p>No diseases detected currently.</p>
      ) : (
        <ul>
          {detected.map((msg, i) => (
            <li key={i}>{msg}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CropHealth;
