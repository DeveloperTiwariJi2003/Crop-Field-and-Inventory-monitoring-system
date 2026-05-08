import React from "react";

const formatMonthYear = (date) => {
  return new Date(date).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });
};

const Warehouse = ({ warehouse, onRelease }) => {
  return (
    <div className="warehouse">
      <h2>📦 Storage Overview</h2>
      <table>
        <thead>
          <tr>
            <th>Crop</th>
            <th>Quantity</th>
            <th>Storage Start</th>
            <th>Storage End</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {warehouse.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.crop}</td>
              <td>{entry.quantity} kg</td>
              <td>{formatMonthYear(entry.start)}</td>
              <td>{formatMonthYear(entry.end)}</td>
              <td>
                <button className="release-btn" onClick={() => onRelease(entry.id)}>
                  ✅ Release
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Warehouse;
