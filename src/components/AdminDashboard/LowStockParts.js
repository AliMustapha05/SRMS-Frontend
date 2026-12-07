import React from "react";
import { Link } from "react-router-dom";

import {
  Package,
  TriangleAlert,
  ChevronRight
} from "lucide-react";

import {
  getStockStatus,
  getStockStatusClass
} from "../../data/inventoryData";

import "../../styles/AdminDashboard/LowStockParts.css";

// Low Stock Parts component
function LowStockParts({ parts = [] }) {

  const lowStockParts = parts
    .filter((part) => getStockStatus(part) !== "In Stock")
    .sort((a, b) => a.quantity - b.quantity);

  return (
    <section className="admin-panel low-stock-panel">

      <div className="low-stock-header">

        <div className="low-stock-title">
          <TriangleAlert size={19} />
          <h3>Low Stock Parts</h3>
        </div>

        <span className="low-stock-count">
          {lowStockParts.length}
        </span>

      </div>

      <div className="low-stock-list">

        {lowStockParts.slice(0, 5).map((part) => (

          <div
            className="low-stock-item"
            key={part.id}
          >

            <div className="low-stock-icon">
              <Package size={20} />
            </div>

            <div className="low-stock-info">

              <strong>{part.name}</strong>

              <p>
                {part.quantity} remaining · Min: {part.minimumStock}
              </p>

            </div>

            <span
              className={`low-stock-status ${
                getStockStatusClass(part)
              }`}
            >
              {getStockStatus(part)}
            </span>

          </div>

        ))}

        {lowStockParts.length === 0 && (

          <p className="low-stock-empty">
            All inventory parts have sufficient stock.
          </p>

        )}

      </div>

      <Link
        to="/admin/inventory"
        className="low-stock-view-all"
      >
        View Inventory
        <ChevronRight size={16} />
      </Link>

    </section>
  );
}

export default LowStockParts;