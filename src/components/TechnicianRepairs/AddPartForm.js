import React, { useState, useEffect } from "react";

import { X, PackagePlus } from "lucide-react";

import {
  getAvailableParts,
  getStockStatus,
  getStockStatusClass,
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/TechnicianRepairs/AddPartForm.css";

// Add Part Form component
function AddPartForm({
  repair,
  parts = [],
  onClose,
  onSave
}) {

  const availableParts = getAvailableParts(parts);

  const [formData, setFormData] = useState({
    partId: "",
    quantity: 1
  });

  const [error, setError] = useState("");

  const selectedPart = parts.find(
    (part) => part.id === formData.partId
  );

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    const quantity = Number(formData.quantity);

    if (!selectedPart) {
      setError("Please select a part.");
      return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
      setError("Quantity must be at least 1.");
      return;
    }

    if (quantity > selectedPart.quantity) {
      setError(
        `Only ${selectedPart.quantity} unit(s) available in stock.`
      );
      return;
    }

    onSave({
      partId: selectedPart.id,
      quantity
    });
  };

  useEffect(() => {
    // Close the form when Escape is pressed
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [onClose]);

  return (
    <div
      className="add-part-overlay"
      onClick={onClose}
    >

      <div
        className="add-part-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-part-title"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="add-part-header">

          <div className="add-part-heading">

            <div className="add-part-heading-icon">
              <PackagePlus size={22} />
            </div>

            <div>
              <h2 id="add-part-title">Add Part Used</h2>
              <p>Record a spare part used in {repair.id}</p>
            </div>

          </div>

          <button
            type="button"
            className="add-part-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="add-part-body">

            <div className="add-part-group">

              <label htmlFor="add-part-select">
                Spare Part <span>*</span>
              </label>

              <select
                id="add-part-select"
                name="partId"
                value={formData.partId}
                onChange={handleChange}
                required
                autoFocus
              >
                <option value="">Select a part</option>

                {availableParts.map((part) => (
                  <option key={part.id} value={part.id}>
                    {part.name} - {part.compatibility} ({part.quantity} in stock)
                  </option>
                ))}
              </select>

              {availableParts.length === 0 && (
                <small className="add-part-warning">
                  No parts are currently in stock.
                </small>
              )}

            </div>

            <div className="add-part-group">

              <label htmlFor="add-part-quantity">
                Quantity <span>*</span>
              </label>

              <input
                id="add-part-quantity"
                type="number"
                name="quantity"
                min={1}
                max={selectedPart?.quantity || 1}
                value={formData.quantity}
                onChange={handleChange}
                required
              />

            </div>

            {selectedPart && (
              <div className="add-part-summary">

                <div>
                  <small>Location</small>
                  <strong>{selectedPart.location}</strong>
                </div>

                <div>
                  <small>Unit Price</small>
                  <strong>
                    {formatInventoryPrice(selectedPart.sellingPrice)}
                  </strong>
                </div>

                <div>
                  <small>Stock</small>
                  <span
                    className={`add-part-stock ${getStockStatusClass(
                      selectedPart
                    )}`}
                  >
                    {getStockStatus(selectedPart)}
                  </span>
                </div>

              </div>
            )}

            {error && (
              <p className="add-part-error" role="alert">
                {error}
              </p>
            )}

          </div>

          <div className="add-part-footer">

            <button
              type="button"
              className="add-part-cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="add-part-save"
              disabled={!formData.partId}
            >
              Add Part
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddPartForm;
