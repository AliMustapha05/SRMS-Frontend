import React, { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";

import { formatMoney } from "../../data/billingData";

import "../../styles/BillingPage/BillingForm.css";

// Invoice Form component
function InvoiceForm({ onClose, onSave, invoices }) {
  const [formData, setFormData] = useState({
    repairId: "",
    customerName: "",
    deviceName: "",
    discount: 0
  });

  const [items, setItems] = useState([
    {
      description: "",
      quantity: 1,
      price: 0
    }
  ]);

  const [error, setError] = useState("");

  const subtotal = items.reduce(
    (total, item) =>
      total + Number(item.quantity) * Number(item.price),
    0
  );

  const total = Math.max(
    0,
    subtotal - Number(formData.discount || 0)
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

  // Update one invoice line item
  const handleItemChange = (index, field, value) => {
    setItems((previous) =>
      previous.map((item, i) =>
        i === index
          ? { ...item, [field]: value }
          : item
      )
    );
  };

  // Add an empty invoice line item
  const addItem = () => {
    setItems((previous) => [
      ...previous,
      {
        description: "",
        quantity: 1,
        price: 0
      }
    ]);
  };

  // Remove an invoice line item
  const removeItem = (index) => {
    if (items.length === 1) return;

    setItems((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    const repairId = formData.repairId.trim().toUpperCase();

    if (
      !repairId ||
      !formData.customerName.trim() ||
      !formData.deviceName.trim()
    ) {
      setError("Please complete all required fields.");
      return;
    }

    const existingInvoice = invoices.some(
      (invoice) =>
        invoice.repairId.toUpperCase() === repairId
    );

    if (existingInvoice) {
      setError("An invoice already exists for this repair.");
      return;
    }

    if (items.some((item) => !item.description.trim())) {
      setError("Please enter a description for every item.");
      return;
    }

    if (Number(formData.discount) > subtotal) {
      setError("Discount cannot exceed the subtotal.");
      return;
    }

    onSave({
      ...formData,
      repairId,
      customerName: formData.customerName.trim(),
      deviceName: formData.deviceName.trim(),
      discount: Number(formData.discount),
      items: items.map((item) => ({
        description: item.description.trim(),
        quantity: Number(item.quantity),
        price: Number(item.price)
      }))
    });
  };

  return (
    <div className="billing-modal-overlay">
      <div
        className="billing-modal invoice-modal"
        role="dialog"
        aria-modal="true"
        aria-label="New Invoice"
      >
        <div className="billing-modal-header">
          <div>
            <h2>New Invoice</h2>
            <p>Create an invoice for a repair ticket.</p>
          </div>

          <button onClick={onClose} aria-label="Close">
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="billing-modal-body">
            <div className="billing-form-grid">
              <label>
                Repair Ticket ID

                <input
                  name="repairId"
                  value={formData.repairId}
                  onChange={handleChange}
                  placeholder="REP-2026-000130"
                  required
                />
              </label>

              <label>
                Customer Name

                <input
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                />
              </label>

              <label className="billing-full-width">
                Device Name

                <input
                  name="deviceName"
                  value={formData.deviceName}
                  onChange={handleChange}
                  required
                />
              </label>
            </div>

            <div className="billing-items-heading">
              <h3>Invoice Items</h3>

              <button
                type="button"
                className="billing-secondary-button"
                onClick={addItem}
              >
                <Plus size={16} />
                Add Item
              </button>
            </div>

            {items.map((item, index) => (
              <div className="billing-form-item" key={index}>
                <label>
                  Description

                  <input
                    value={item.description}
                    placeholder="Part or service"
                    onChange={(e) =>
                      handleItemChange(
                        index,
                        "description",
                        e.target.value
                      )
                    }
                    required
                  />
                </label>

                <label>
                  Qty

                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleItemChange(
                        index,
                        "quantity",
                        e.target.value
                      )
                    }
                    required
                  />
                </label>

                <label>
                  Price ($)

                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.price}
                    onChange={(e) =>
                      handleItemChange(
                        index,
                        "price",
                        e.target.value
                      )
                    }
                    required
                  />
                </label>

                <button
                  type="button"
                  className="billing-remove-item"
                  disabled={items.length === 1}
                  onClick={() => removeItem(index)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            <label className="billing-discount-field">
              Discount ($)

              <input
                type="number"
                name="discount"
                min="0"
                step="0.01"
                value={formData.discount}
                onChange={handleChange}
                required
              />
            </label>

            <div className="billing-form-summary">
              <div>
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal)}</strong>
              </div>

              <div>
                <span>Discount</span>
                <strong>
                  {formatMoney(Number(formData.discount))}
                </strong>
              </div>

              <div className="billing-form-total">
                <span>Invoice Total</span>
                <strong>{formatMoney(total)}</strong>
              </div>
            </div>

            {error && (
              <p className="billing-form-error">{error}</p>
            )}
          </div>

          <div className="billing-modal-footer">
            <button
              type="button"
              className="billing-secondary-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="billing-primary-button"
            >
              Create Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default InvoiceForm;