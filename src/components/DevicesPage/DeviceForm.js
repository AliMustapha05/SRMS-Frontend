import React, { useState, useEffect } from "react";

import {
  X,
  Smartphone,
  Pencil
} from "lucide-react";

import { deviceTypes } from "../../data/devicesData";

import "../../styles/DevicesPage/DeviceForm.css";

// Device Form component
function DeviceForm({
  mode,
  device,
  customers,
  onClose,
  onSave
}) {
  const isEdit = mode === "edit";

  const [formData, setFormData] = useState({
    customerId: device?.customerId || "",
    type: device?.type || "",
    brand: device?.brand || "",
    model: device?.model || "",
    serialNumber: device?.serialNumber || "",
    imei: device?.imei || "",
    color: device?.color || ""
  });

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // Save device to the page state (demo data)
  const handleSubmit = (e) => {
    e.preventDefault();

    onSave?.({
      ...formData,
      brand: formData.brand.trim(),
      model: formData.model.trim(),
      serialNumber: formData.serialNumber.trim(),
      imei: formData.imei.trim(),
      color: formData.color.trim()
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
      className="device-modal-overlay"
      onClick={onClose}
    >

      <div
        className="device-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="device-form-title"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="device-form-header">

          <div className="device-form-heading">

            <div className="device-form-heading-icon">
              {isEdit
                ? <Pencil size={24} />
                : <Smartphone size={25} />}
            </div>

            <div>
              <h2 id="device-form-title">
                {isEdit ? "Edit Device" : "Add New Device"}
              </h2>

              <p>
                {isEdit
                  ? "Update the device information."
                  : "Register a new customer device."}
              </p>
            </div>

          </div>

          <button
            className="device-form-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="device-form-body">

            <div className="device-form-group full-width">

              <label htmlFor="device-customer">
                Customer <span>*</span>
              </label>

              <select
                id="device-customer"
                name="customerId"
                value={formData.customerId}
                onChange={handleChange}
                required
                autoFocus
              >
                <option value="">Select customer</option>

                {customers.map((customer) => (
                  <option
                    key={customer.id}
                    value={customer.id}
                  >
                    {customer.name} - {customer.phone}
                  </option>
                ))}
              </select>

            </div>

            <div className="device-form-group">

              <label htmlFor="device-type">
                Device Type <span>*</span>
              </label>

              <select
                id="device-type"
                name="type"
                value={formData.type}
                onChange={handleChange}
                required
              >
                <option value="">Select device type</option>

                {deviceTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>

            </div>

            <div className="device-form-group">

              <label htmlFor="device-brand">
                Brand <span>*</span>
              </label>

              <input
                id="device-brand"
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                placeholder="e.g. Apple"
                required
              />

            </div>

            <div className="device-form-group">

              <label htmlFor="device-model">
                Model <span>*</span>
              </label>

              <input
                id="device-model"
                type="text"
                name="model"
                value={formData.model}
                onChange={handleChange}
                placeholder="e.g. iPhone 14"
                required
              />

            </div>

            <div className="device-form-group">

              <label htmlFor="device-color">Color</label>

              <input
                id="device-color"
                type="text"
                name="color"
                value={formData.color}
                onChange={handleChange}
                placeholder="e.g. Black"
              />

            </div>

            <div className="device-form-group">

              <label htmlFor="device-serial">
                Serial Number
              </label>

              <input
                id="device-serial"
                type="text"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleChange}
                placeholder="Enter serial number"
              />

            </div>

            {formData.type === "Smartphone" && (
              <div className="device-form-group">

                <label htmlFor="device-imei">IMEI</label>

                <input
                  id="device-imei"
                  type="text"
                  inputMode="numeric"
                  name="imei"
                  value={formData.imei}
                  onChange={handleChange}
                  placeholder="Enter IMEI number"
                  maxLength={15}
                  pattern="[0-9]{15}"
                />

              </div>
            )}

            <p className="device-form-notice full-width">
              Demo mode: changes are kept until the page
              is refreshed.
            </p>

          </div>

          <div className="device-form-footer">

            <button
              type="button"
              className="device-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="device-save-button"
            >
              {isEdit ? "Save Changes" : "Add Device"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default DeviceForm;