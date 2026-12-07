import React, { useState } from "react";

import { X, Info } from "lucide-react";

import {
  inventoryCategories
} from "../../data/inventoryData";

import "../../styles/InventoryPage/InventoryForm.css";

// Inventory Form component
function InventoryForm({ part, onClose }) {

  const isEditing = Boolean(part);

  const [formData, setFormData] = useState({
    name: part?.name || "",
    category: part?.category || "",
    compatibility: part?.compatibility || "",
    quantity: part?.quantity ?? 0,
    minimumStock: part?.minimumStock ?? 5,
    unitCost: part?.unitCost ?? 0,
    sellingPrice: part?.sellingPrice ?? 0,
    supplier: part?.supplier || "",
    location: part?.location || ""
  });

  const [message, setMessage] = useState("");

  // Update form data when an input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };

  // Validate and submit the form
  const handleSubmit = (e) => {

    e.preventDefault();

    setMessage(
      "Frontend preview only. Inventory information will be saved after connecting the backend."
    );

  };

  const fields = [
    {
      name: "compatibility",
      label: "Compatibility",
      type: "text",
      placeholder: "Device or model"
    },
    {
      name: "quantity",
      label: isEditing ? "Current Quantity" : "Initial Quantity",
      type: "number",
      min: 0,
      step: 1,
      required: true,
      readOnly: isEditing
    },
    {
      name: "minimumStock",
      label: "Minimum Stock",
      type: "number",
      min: 0,
      step: 1,
      required: true
    },
    {
      name: "unitCost",
      label: "Unit Cost ($)",
      type: "number",
      min: 0,
      step: 0.01,
      required: true
    },
    {
      name: "sellingPrice",
      label: "Selling Price ($)",
      type: "number",
      min: 0,
      step: 0.01,
      required: true
    },
    {
      name: "supplier",
      label: "Supplier",
      type: "text",
      placeholder: "Supplier name"
    },
    {
      name: "location",
      label: "Storage Location",
      type: "text",
      placeholder: "Shelf A1"
    }
  ];

  return (
    <div className="inventory-modal-overlay">

      <div
        className="inventory-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inventory-form-title"
      >

        <div className="inventory-form-header">

          <div>

            <h2 id="inventory-form-title">
              {isEditing
                ? "Edit Inventory Part"
                : "Add Inventory Part"}
            </h2>

            <p>Enter the spare part information.</p>

          </div>

          <button
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="inventory-form-grid">

            <div className="inventory-form-field full-width">

              <label htmlFor="inventory-name">
                Part Name *
              </label>

              <input
                id="inventory-name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter part name"
                required
              />

            </div>

            <div className="inventory-form-field">

              <label htmlFor="inventory-category">
                Category *
              </label>

              <select
                id="inventory-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >

                <option value="">Select category</option>

                {inventoryCategories.map((category) => (

                  <option
                    key={category}
                    value={category}
                  >
                    {category}
                  </option>

                ))}

              </select>

            </div>

            {fields.map((field) => (

              <div
                className="inventory-form-field"
                key={field.name}
              >

                <label htmlFor={`inventory-${field.name}`}>

                  {field.label}

                  {field.required ? " *" : ""}

                </label>

                <input
                  id={`inventory-${field.name}`}
                  name={field.name}
                  type={field.type}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  min={field.min}
                  step={field.step}
                  required={field.required}
                  readOnly={field.readOnly}
                />

              </div>

            ))}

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
              {isEditing ? "Save Changes" : "Add Part"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default InventoryForm;