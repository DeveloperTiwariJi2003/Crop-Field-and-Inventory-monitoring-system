import React from "react";

const Suggestions = ({ warehouse, idealStock, warehouseLimit }) => {
  // Total usage in the warehouse
  const getTotalWarehouseUsage = () => {
    return warehouse.reduce((sum, entry) => sum + entry.quantity, 0);
  };

  // Usage for a specific crop
  const getCropUsage = (crop) => {
    return warehouse
      .filter((entry) => entry.crop === crop)
      .reduce((sum, entry) => sum + entry.quantity, 0);
  };

  return (
    <div className="suggestions">
      <h2>🌱 Planting Suggestions</h2>
      <ul>
        {Object.entries(idealStock).map(([crop, idealQuantity]) => {
          const totalUsed = getTotalWarehouseUsage();
          const cropUsed = getCropUsage(crop);

          const enoughWarehouseSpace = totalUsed + idealQuantity <= warehouseLimit;
          const withinCropLimit = cropUsed + idealQuantity <= idealStock[crop];

          const canPlant = enoughWarehouseSpace && withinCropLimit;

          return (
            <li key={crop} className={canPlant ? "allowed" : "not-allowed"}>
              {canPlant
                ? ` You can plant ${crop} now.`
                : ` Avoid planting ${crop}. Limit exceeded.`}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Suggestions;
