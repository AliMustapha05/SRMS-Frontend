import React, { useState } from "react";
import {
  X,
  UserRound,
  Phone,
  Mail,
  MapPin,
  UserPlus,
  Pencil
} from "lucide-react";

import "../../styles/CustomersPage/CustomerForm.css";

// Customer Form component
function CustomerForm({ mode, customer, onClose, onSave }) {

  const isEdit = mode === "edit";

  const [formData, setFormData] = useState({
    name: customer?.name || "",
    phone: customer?.phone || "",
    email: customer?.email || "",
    address: customer?.address || ""
  });

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Save customer to the page state (demo data)
  const handleSubmit = (e) => {
    e.preventDefault();

    onSave?.({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      address: formData.address.trim()
    });
  };

  return (
    <div
      className="customer-modal-overlay"
      onClick={onClose}
    >

      <div
        className="customer-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="customer-form-title"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="customer-form-header">

          <div className="customer-form-title">

            <div className="customer-form-title-icon">
              {isEdit ? <Pencil size={24} /> : <UserPlus size={24} />}
            </div>

            <div>
              <h2 id="customer-form-title">
                {isEdit ? "Edit Customer" : "Add New Customer"}
              </h2>

              <p>
                {isEdit
                  ? "Update the customer's information."
                  : "Enter the new customer's information."}
              </p>
            </div>

          </div>

          <button
            className="customer-form-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="customer-form-body">

            <div className="customer-form-group">

              <label htmlFor="customer-name">
                Full Name <span>*</span>
              </label>

              <div className="customer-form-input">
                <UserRound size={18} />

                <input
                  id="customer-name"
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  autoFocus
                />
              </div>

            </div>

            <div className="customer-form-group">

              <label htmlFor="customer-phone">
                Phone Number <span>*</span>
              </label>

              <div className="customer-form-input">
                <Phone size={18} />

                <input
                  id="customer-phone"
                  type="tel"
                  name="phone"
                  placeholder="+961 XX XXX XXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="customer-form-group">

              <label htmlFor="customer-email">
                Email Address
              </label>

              <div className="customer-form-input">
                <Mail size={18} />

                <input
                  id="customer-email"
                  type="email"
                  name="email"
                  placeholder="customer@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

            </div>

            <div className="customer-form-group">

              <label htmlFor="customer-address">
                Address
              </label>

              <div className="customer-form-input">
                <MapPin size={18} />

                <input
                  id="customer-address"
                  type="text"
                  name="address"
                  placeholder="Enter customer address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

            </div>

            <p className="customer-form-demo-notice">
              Demo mode: changes are kept until the page is refreshed.
            </p>

          </div>

          <div className="customer-form-footer">

            <button
              type="button"
              className="customer-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="customer-save-button"
            >
              {isEdit ? "Save Changes" : "Add Customer"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CustomerForm;