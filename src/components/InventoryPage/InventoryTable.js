import React, { useState } from "react";

import {
  Package,
  MoreVertical,
  Eye,
  Pencil,
  PackagePlus
} from "lucide-react";

import {
  getStockStatus,
  getStockStatusClass,
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryTable.css";

// Inventory Table component
function InventoryTable({
  parts,
  selectedId,
  onView,
  onEdit,
  onRestock,
  canManageInventory
}) {

  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="inventory-table-wrapper">

      <table className="inventory-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Part Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Min. Stock</th>
            <th>Unit Cost</th>
            <th>Supplier</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {parts.map((part) => (

            <tr
              key={part.id}
              className={
                selectedId === part.id
                  ? "inventory-selected-row"
                  : ""
              }
            >

              <td>{part.id}</td>

              <td>

                <button
                  className="inventory-part-name"
                  onClick={() => onView(part)}
                >

                  <div className="inventory-part-icon">
                    <Package size={21} />
                  </div>

                  <span>{part.name}</span>

                </button>

              </td>

              <td>{part.category}</td>

              <td>
                <strong className={
                  part.quantity <= part.minimumStock
                    ? "inventory-low-quantity"
                    : ""
                }>
                  {part.quantity}
                </strong>
              </td>

              <td>{part.minimumStock}</td>

              <td>
                {formatInventoryPrice(part.unitCost)}
              </td>

              <td>{part.supplier}</td>

              <td>

                <span className={`inventory-status ${
                  getStockStatusClass(part)
                }`}>
                  {getStockStatus(part)}
                </span>

              </td>

              <td className="inventory-actions-cell">

                <button
                  className="inventory-action-button"
                  aria-label={`Actions for ${part.name}`}
                  aria-expanded={openMenu === part.id}
                  onClick={() =>
                    setOpenMenu(
                      openMenu === part.id
                        ? null
                        : part.id
                    )
                  }
                >
                  <MoreVertical size={18} />
                </button>

                {openMenu === part.id && (

                  <div className="inventory-action-menu">

                    <button
                      onClick={() => {
                        onView(part);
                        setOpenMenu(null);
                      }}
                    >
                      <Eye size={15} />
                      View Details
                    </button>

                    {/* Edit and Restock - Admin only */}
                    {canManageInventory && (
                      <>
                        <button
                          onClick={() => {
                            onEdit(part);
                            setOpenMenu(null);
                          }}
                        >
                          <Pencil size={15} />
                          Edit Part
                        </button>

                        <button
                          onClick={() => {
                            onRestock(part);
                            setOpenMenu(null);
                          }}
                        >
                          <PackagePlus size={15} />
                          Restock
                        </button>
                      </>
                    )}

                  </div>

                )}

              </td>

            </tr>

          ))}

          {parts.length === 0 && (

            <tr>
              <td
                colSpan={9}
                className="inventory-empty-table"
              >
                No inventory parts found.
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default InventoryTable;