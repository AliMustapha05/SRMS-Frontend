import React from "react";

import {
  X,
  Package,
  Pencil,
  PackagePlus,
  TriangleAlert,
  Clock
} from "lucide-react";

import {
  getStockStatus,
  getStockStatusClass,
  formatInventoryPrice,
  formatInventoryDate
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryDetails.css";

// Inventory Details component
function InventoryDetails({
  part,
  onClose,
  onEdit,
  onRestock,
  canManageInventory
}) {
  if (!part) return null;

  const status = getStockStatus(part);

  const information = [
    {
      label: "Category",
      value: part.category
    },
    {
      label: "Compatibility",
      value: part.compatibility
    },
    {
      label: "Supplier",
      value: part.supplier
    },
    {
      label: "Storage Location",
      value: part.location
    }
  ];

  const stockInformation = [
    {
      label: "Available Quantity",
      value: `${part.quantity} units`
    },
    {
      label: "Minimum Stock",
      value: `${part.minimumStock} units`
    },
    {
      label: "Unit Cost",
      value: formatInventoryPrice(part.unitCost)
    },
    {
      label: "Selling Price",
      value: formatInventoryPrice(part.sellingPrice)
    },
    {
      label: "Total Stock Value",
      value: formatInventoryPrice(
        part.quantity * part.unitCost
      )
    }
  ];

  return (
    <aside className="inventory-details-panel">

      <div className="inventory-details-header">
        <h3>Part Details</h3>

        <button
          onClick={onClose}
          aria-label="Close part details"
        >
          <X size={19} />
        </button>
      </div>

      <div className="inventory-details-profile">

        <div className="inventory-details-icon">
          <Package size={36} />
        </div>

        <div>
          <h3>{part.name}</h3>
          <p>{part.id}</p>

          <span
            className={`inventory-status ${getStockStatusClass(part)}`}
          >
            {status}
          </span>
        </div>

      </div>

      <section className="inventory-details-section">

        <h4>Part Information</h4>

        {information.map((item) => (
          <div
            className="inventory-information-row"
            key={item.label}
          >
            <span>{item.label}</span>
            <strong>{item.value || "—"}</strong>
          </div>
        ))}

      </section>

      <section className="inventory-details-section">

        <h4>Stock Information</h4>

        {stockInformation.map((item) => (
          <div
            className="inventory-information-row"
            key={item.label}
          >
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}

      </section>

      {status !== "In Stock" && (
        <div
          className={`inventory-stock-alert ${getStockStatusClass(part)}`}
        >
          <TriangleAlert size={19} />

          <div>
            <strong>{status}</strong>

            <p>
              {part.quantity === 0
                ? "This part is unavailable. Restock is required."
                : "Quantity has reached the minimum stock level."}
            </p>
          </div>
        </div>
      )}

      <section className="inventory-details-section">

        <h4>Record Information</h4>

        <div className="inventory-information-row">
          <span>Created At</span>

          <strong>
            {formatInventoryDate(part.createdAt)}
          </strong>
        </div>

        <div className="inventory-last-updated">
          <Clock size={14} />

          <span>
            Last updated:{" "}
            {formatInventoryDate(part.updatedAt, true)}
          </span>
        </div>

      </section>

      {/* Edit and Restock - Admin only */}
      {canManageInventory && (
        <div className="inventory-details-buttons">

          <button
            className="inventory-edit-button"
            onClick={() => onEdit(part)}
          >
            <Pencil size={15} />
            Edit Part
          </button>

          <button
            className="inventory-restock-button"
            onClick={() => onRestock(part)}
          >
            <PackagePlus size={16} />
            Restock
          </button>

        </div>
      )}

    </aside>
  );
}

export default InventoryDetails;