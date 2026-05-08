import React, { useState } from "react";
import Dashboard from "./components/Dashboard";
import Warehouse from "./components/Warehouse";
import Suggestions from "./components/Suggestions";
import CropHealth from "./components/CropHealth";
import StockConfigPanel from "./components/StockConfigPanel";
import "./styles.css";

console.log("App Component Loaded");

const growthData = {
  Apple: 3,
  Corn: 2,
  Grape: 1,
  Tomato: 4,
  Potato: 1,
};


const App = () => {
  const [warehouse, setWarehouse] = useState([]);
  const [idealStock, setIdealStock] = useState({
    Apple: 1000,
    Corn: 10000,
    Grape: 800,
    Tomato: 1200,
    Potato: 1000,
  });

  const [warehouseLimit, setWarehouseLimit] = useState(5000);
  const [showConfig, setShowConfig] = useState(false);

  const checkWarehouseAvailability = (startDate, endDate, quantity) => {
    const usedCapacity = {};
  
    warehouse.forEach((entry) => {
      const tempDate = new Date(entry.start);
      const end = new Date(entry.end);
      while (tempDate <= end) {
        const key = `${tempDate.getMonth()}-${tempDate.getFullYear()}`;
        usedCapacity[key] = (usedCapacity[key] || 0) + entry.quantity;
        tempDate.setMonth(tempDate.getMonth() + 1);
      }
    });
  
    const tempDate = new Date(startDate);
    while (tempDate <= endDate) {
      const key = `${tempDate.getMonth()}-${tempDate.getFullYear()}`;
      const available = warehouseLimit - (usedCapacity[key] || 0);
      if (quantity > available) return false;
      tempDate.setMonth(tempDate.getMonth() + 1);
    }
  
    return true;
  };
  

  const handleNewCrop = (crop, quantity, storageTime) => {
    const growthDuration = growthData[crop];
    const currentDate = new Date();
  
    // Calculate when crop is ready (end of growth)
    const startDate = new Date(currentDate);
    startDate.setMonth(startDate.getMonth() + growthDuration);
  
    // End of storage duration
    const endDate = new Date(startDate);
    endDate.setMonth(endDate.getMonth() + storageTime - 1);
  
    const months = [];
    const tempDate = new Date(startDate);
    while (tempDate <= endDate) {
      months.push(`${tempDate.getMonth()}-${tempDate.getFullYear()}`);
      tempDate.setMonth(tempDate.getMonth() + 1);
    }
  
    if (!checkWarehouseAvailability(startDate, endDate, quantity)) {
      alert("Cannot add: Not enough space during storage months!");
      return;
    }
  
    const entry = {
      id: Date.now(),
      crop,
      quantity,
      start: startDate,
      end: endDate,
      months,
      plantedAt: new Date().toISOString()
    };
  
    setWarehouse((prev) => [...prev, entry]);
  };
  

  const handleRelease = (id) => {
    setWarehouse((prev) => prev.filter((entry) => entry.id !== id));
  };

  const handleUpdateLimit = (crop, limit) => {
    setIdealStock((prev) => ({
      ...prev,
      [crop]: Number(limit),
    }));
  };

  return (
    <div className="container">
      <div className="dashboard">
        <div className="left-panel">
          <Dashboard
            onAddCrop={handleNewCrop}
            idealStock={idealStock}
            setLimit={handleUpdateLimit}
          />
          <Warehouse warehouse={warehouse} onRelease={handleRelease} />
        </div>
        <div className="right-panel">
          <button className="toggle-btn" onClick={() => setShowConfig(!showConfig)}>
            {showConfig ? "Hide Config Panel" : "Show Config Panel"}
          </button>
          {showConfig && (
            <StockConfigPanel
              idealStock={idealStock}
              setLimit={handleUpdateLimit}
              warehouseLimit={warehouseLimit}
              setWarehouseLimit={setWarehouseLimit}
            />
          )}
          <Suggestions
            warehouse={warehouse}
            idealStock={idealStock}
            warehouseLimit={warehouseLimit}
          />
          <CropHealth warehouse={warehouse} />
        </div>
      </div>
    </div>
  );
};

export default App;
