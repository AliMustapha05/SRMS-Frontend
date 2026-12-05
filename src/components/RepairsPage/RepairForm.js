import React, { useState, useEffect } from "react";
import { X, Wrench, Pencil } from "lucide-react";

import {
  repairPriorities,
  repairStatuses
} from "../../data/repairsData";

import "../../styles/RepairsPage/RepairForm.css";

function RepairForm({
  mode,
  repair,
  customers,
  devices,
  technicians,
  onClose
}) {

  const isEdit = mode === "edit";

  const [formData, setFormData] = useState({
    customerId: repair?.customer?.id || "",
    deviceId: repair?.deviceId || "",
    technicianId: repair?.technicianId || "",
    problem: repair?.problem || "",
    priority: repair?.priority || "Medium",
    status: repair?.status || "Received"
  });

  const customerDevices = devices.filter(
    (device) =>
      device.customerId === formData.customerId
  );

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,

      ...(name === "customerId"
        ? { deviceId: "" }
        : {})
    }));
  };

  useEffect(() => {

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
            className="repair-form-close"
            onClick={onClose}
            aria-label="Close form"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={(e) => e.preventDefault()}>

          <div className="repair-form-body">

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

            <div className="repair-form-group">

              <label htmlFor="repair-technician">
                Assign Technician
              </label>

              <select
                id="repair-technician"
                name="technicianId"
                value={formData.technicianId}
                onChange={handleChange}
              >

                <option value="">Unassigned</option>

                {technicians.map((technician) => (
                  <option
                    key={technician.id}
                    value={technician.id}
                  >
                    {technician.name}
                  </option>
                ))}

              </select>

            </div>

            {isEdit ? (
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

                <span>Initial Repair Status</span>

                <span className="repair-status received">
                  Received
                </span>

              </div>
            )}

            <p className="repair-form-notice full-width">
              Saving will be available after the backend
              is connected.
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
              disabled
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