import React from "react";

const StockConfigPanel = ({ idealStock, setLimit, warehouseLimit, setWarehouseLimit }) => {
  return (
    <div className="config-panel">
      <h3>📦 Stock Configuration</h3>

      <div className="form">
        <label>Total Warehouse Limit:</label>
        <input
          type="number"
          value={warehouseLimit}
          onChange={(e) => setWarehouseLimit(Number(e.target.value))}
        />
      </div>

      <h4>Ideal Crop Limits:</h4>
      <div className="form">
        {Object.entries(idealStock).map(([crop, value]) => (
          <div key={crop} className="limit-row">
            <span>{crop}:</span>
            <input
              type="number"
              value={value}
              onChange={(e) => setLimit(crop, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StockConfigPanel;
