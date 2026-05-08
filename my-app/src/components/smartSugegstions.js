import React from "react";
import crops from "./cropData";

const SmartSuggestions = ({ bookedSlots }) => {
  return (
    <div>
      <h2>💡 Smart Suggestions</h2>
      <ul>
        {crops.map((crop) => {
          const isAvailable = !bookedSlots[(new Date().getMonth() + crop.growthTime) % 12];
          return (
            <li key={crop.name}>
              {isAvailable ? "" : ""} {isAvailable ? `You can grow ${crop.name}` : `Don't grow ${crop.name} — storage full`}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SmartSuggestions;
