import React, { useState, useEffect } from "react";
import { X, Wrench, Pencil } from "lucide-react";

import {
  repairPriorities,
  repairStatuses,
  getRepairClass
} from "../../data/repairsData";

import "../../styles/RepairsPage/RepairForm.css";

// Repair Form component
function RepairForm({
  mode,
  repair,
  customers,
  devices,
  technicians,
  onClose,
  onSave,
  canAssign = false,
  canUpdateStatus = false
}) {

  const isEdit = mode === "edit";

  const [formData, setFormData] = useState({
    customerId: repair?.customer?.id || "",
    deviceId: repair?.deviceId || "",
    technicianId: repair?.technicianId || "",
    problem: repair?.problem || "",
    priority: repair?.priority || "Medium",
    status: isEdit
      ? repair?.status || "Received"
      : "Received"
  });

  const customerDevices = devices.filter(
    (device) =>
      device.customerId === formData.customerId
  );

  // Retrieve assigned technician
  const assignedTechnician = technicians.find(
    (technician) =>
      technician.id === formData.technicianId
  );

  // Update form data when an input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    // Prevent unauthorized technician assignment
    if (name === "technicianId" && !canAssign) {
      return;
    }

    // Prevent unauthorized status updates
    if (
      name === "status" &&
      (!canUpdateStatus || !isEdit)
    ) {
      return;
    }

    setFormData((previous) => ({
      ...previous,
      [name]: value,

      ...(name === "customerId"
        ? { deviceId: "" }
        : {})
    }));
  };

  // Save repair ticket to the page state (demo data)
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.deviceId || !formData.problem.trim()) {
      return;
    }

    onSave?.(formData);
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
      className="repair-modal-overlay"
      onClick={onClose}
    >

      <div
        className="repair-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="repair-form-title"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="repair-form-header">

          <div className="repair-form-heading">

            <div className="repair-form-heading-icon">
              {isEdit
                ? <Pencil size={23} />
                : <Wrench size={23} />}
            </div>

            <div>

              <h2 id="repair-form-title">
                {isEdit
                  ? "Edit Repair Ticket"
                  : "New Repair Ticket"}
              </h2>

              <p>
                {isEdit
                  ? "Update repair ticket information."
                  : "Register a new repair request."}
              </p>

            </div>

          </div>

          <button
            type="button"
            className="repair-form-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit}>

          <div className="repair-form-body">

            {/* Customer */}

            <div className="repair-form-group">

              <label htmlFor="repair-customer">
                Customer <span>*</span>
              </label>

              <select
                id="repair-customer"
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

            {/* Device */}

            <div className="repair-form-group">

              <label htmlFor="repair-device">
                Device <span>*</span>
              </label>

              <select
                id="repair-device"
                name="deviceId"
                value={formData.deviceId}
                onChange={handleChange}
                disabled={!formData.customerId}
                required
              >

                <option value="">
                  {!formData.customerId
                    ? "Select a customer first"
                    : "Select device"}
                </option>

                {customerDevices.map((device) => (
                  <option
                    key={device.id}
                    value={device.id}
                  >
                    {device.brand} {device.model}
                  </option>
                ))}

              </select>

              {formData.customerId &&
                customerDevices.length === 0 && (
                  <small className="repair-form-warning">
                    This customer has no registered devices.
                  </small>
                )}

            </div>

            {/* Problem Description */}

            <div className="repair-form-group full-width">

              <label htmlFor="repair-problem">
                Problem Description <span>*</span>
              </label>

              <textarea
                id="repair-problem"
                name="problem"
                value={formData.problem}
                onChange={handleChange}
                placeholder="Describe the problem reported by the customer..."
                rows={4}
                required
              />

            </div>

            {/* Priority */}

            <div className="repair-form-group">

              <label htmlFor="repair-priority">
                Priority <span>*</span>
              </label>

              <select
                id="repair-priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                required
              >

                {repairPriorities.map((priority) => (
                  <option key={priority} value={priority}>
                    {priority}
                  </option>
                ))}

              </select>

            </div>

            {/* Technician Assignment */}

            <div className="repair-form-group">

              <label htmlFor="repair-technician">
                {canAssign
                  ? "Assign Technician"
                  : "Assigned Technician"}
              </label>

              {canAssign ? (

                <select
                  id="repair-technician"
                  name="technicianId"
                  value={formData.technicianId}
                  onChange={handleChange}
                >

                  <option value="">Unassigned</option>

                  {technicians
                    .filter(
                      (technician) =>
                        technician.active !== false ||
                        technician.id === formData.technicianId
                    )
                    .map((technician) => (
                      <option
                        key={technician.id}
                        value={technician.id}
                        disabled={technician.active === false}
                      >
                        {technician.name}
                        {technician.active === false
                          ? " (Inactive)"
                          : ""}
                      </option>
                    ))}

                </select>

              ) : (

                <input
                  id="repair-technician"
                  type="text"
                  value={
                    assignedTechnician?.name ||
                    (formData.technicianId
                      ? "Unknown technician"
                      : "Unassigned")
                  }
                  readOnly
                />

              )}

            </div>

            {/* Repair Status */}

            {isEdit && canUpdateStatus ? (

              <div className="repair-form-group full-width">

                <label htmlFor="repair-status">
                  Repair Status
                </label>

                <select
                  id="repair-status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >

                  {repairStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}

                </select>

              </div>

            ) : (

              <div className="repair-initial-status full-width">

                <span>
                  {isEdit
                    ? "Current Repair Status"
                    : "Initial Repair Status"}
                </span>

                <span
                  className={`repair-status ${
                    getRepairClass(formData.status)
                  }`}
                >
                  {formData.status}
                </span>

              </div>

            )}

            <p className="repair-form-notice full-width">
              Demo mode: changes are kept until the page
              is refreshed.
            </p>

          </div>

          <div className="repair-form-footer">

            <button
              type="button"
              className="repair-cancel-button"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="repair-save-button"
              disabled={
                !formData.deviceId ||
                !formData.problem.trim()
              }
            >
              {isEdit
                ? "Save Changes"
                : "Create Repair Ticket"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default RepairForm;