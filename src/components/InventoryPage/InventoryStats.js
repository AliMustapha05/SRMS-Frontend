import React from "react";

import {
  Package,
  Boxes,
  TriangleAlert,
  PackageX,
  Wallet
} from "lucide-react";

import {
  getInventoryStats,
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryStats.css";

// Inventory Stats component
function InventoryStats({ parts }) {

  const stats = getInventoryStats(parts);

  const cards = [
    {
      title: "Total Parts",
      value: stats.totalParts,
      description: "Registered spare parts",
      icon: Package,
      color: "blue"
    },
    {
      title: "Units in Stock",
      value: stats.totalUnits,
      description: "Available inventory units",
      icon: Boxes,
      color: "blue"
    },
    {
      title: "Low Stock",
      value: stats.lowStock,
      description: "Parts requiring restock",
      icon: TriangleAlert,
      color: "orange"
    },
    {
      title: "Out of Stock",
      value: stats.outOfStock,
      description: "Unavailable parts",
      icon: PackageX,
      color: "red"
    },
    {
      title: "Inventory Value",
      value: formatInventoryPrice(stats.totalValue),
      description: "Total inventory cost",
      icon: Wallet,
      color: "green"
    }
  ];

  return (
    <div className="inventory-stats-grid">

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            className="inventory-stat-card"
            key={card.title}
          >

            <div className={`inventory-stat-icon ${card.color}`}>
              <Icon size={24} />
            </div>

            <div className="inventory-stat-info">

              <p>{card.title}</p>

              <h2>{card.value}</h2>

              <span>{card.description}</span>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default InventoryStats;