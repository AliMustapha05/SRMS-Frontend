import React, { useState } from "react";

import {
  X,
  PackagePlus,
  Info
} from "lucide-react";

import {
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryForm.css";

// Restock Form component
function RestockForm({ part, onClose }) {

  const [quantity, setQuantity] = useState(1);

  const [unitCost, setUnitCost] = useState(
    part.unitCost
  );

  const [supplier, setSupplier] = useState(
    part.supplier
  );

  const [message, setMessage] = useState("");

  const addedQuantity = Math.max(
    0,
    Number(quantity) || 0
  );

  const newQuantity =
    part.quantity + addedQuantity;

  const totalCost =
    addedQuantity * (Number(unitCost) || 0);

  // Validate and submit the form
  const handleSubmit = (e) => {

    e.preventDefault();

    setMessage(
      "Frontend preview only. Stock quantities will be updated after connecting the backend."
    );

  };

  return (
    <div className="inventory-modal-overlay">

      <div
        className="inventory-form-modal restock-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="restock-form-title"
      >

        <div className="inventory-form-header">

          <div>

            <h2 id="restock-form-title">
              Restock Part
            </h2>

            <p>Add new units to inventory.</p>

          </div>

          <button
            onClick={onClose}
            aria-label="Close restock form"
          >
            <X size={22} />
          </button>

        </div>

        <div className="inventory-restock-profile">

          <PackagePlus size={28} />

          <div>

            <strong>{part.name}</strong>

            <p>{part.id}</p>

          </div>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="inventory-form-grid">

            <div className="inventory-form-field">

              <label>Current Quantity</label>

              <input
                type="number"
                value={part.quantity}
                readOnly
              />

            </div>

            <div className="inventory-form-field">

              <label htmlFor="restock-quantity">
                Quantity to Add *
              </label>

              <input
                id="restock-quantity"
                type="number"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
              />

            </div>

            <div className="inventory-form-field">

              <label htmlFor="restock-cost">
                Unit Cost ($) *
              </label>

              <input
                id="restock-cost"
                type="number"
                min="0"
                step="0.01"
                value={unitCost}
                onChange={(e) => setUnitCost(e.target.value)}
                required
              />

            </div>

            <div className="inventory-form-field">

              <label htmlFor="restock-supplier">
                Supplier
              </label>

              <input
                id="restock-supplier"
                type="text"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
              />

            </div>

          </div>

          <div className="inventory-restock-summary">

            <div>

              <span>New Stock Quantity</span>

              <strong>{newQuantity} units</strong>

            </div>

            <div>

              <span>Total Restock Cost</span>

              <strong>
                {formatInventoryPrice(totalCost)}
              </strong>

            </div>

          </div>

          {message && (

            <div
              className="inventory-form-message"
              role="status"
            >
              <Info size={18} />
              {message}
            </div>

          )}

          <div className="inventory-form-footer">

            <button
              type="button"
              className="inventory-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="inventory-save-button"
            >
              Confirm Restock
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default RestockForm;