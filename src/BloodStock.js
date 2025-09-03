import React from 'react';
import './BloodStock.css';

const bloodStockData = [
  { id: 1, bloodType: 'A+', units: 20, lastUpdated: '2025-05-01' },
  { id: 2, bloodType: 'B+', units: 15, lastUpdated: '2025-04-30' },
  { id: 3, bloodType: 'O-', units: 10, lastUpdated: '2025-04-28' },
  { id: 4, bloodType: 'AB+', units: 5, lastUpdated: '2025-04-29' },
];

const BloodStock = () => {
  return (
    <div className="blood-stock-container">
      <h2>Blood Stock Dashboard</h2>
      <table className="blood-stock-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Blood Type</th>
            <th>Units Available</th>
            <th>Last Updated</th>
          </tr>
        </thead>
        <tbody>
          {bloodStockData.map((stock) => (
            <tr key={stock.id}>
              <td>{stock.id}</td>
              <td>{stock.bloodType}</td>
              <td>{stock.units}</td>
              <td>{stock.lastUpdated}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default BloodStock;
