import React, { useState } from "react";

import {
  Stethoscope,
  CircleCheck,
  Save
} from "lucide-react";

import "../../styles/TechnicianRepairs/DiagnosisForm.css";

// Diagnosis Form component
function DiagnosisForm({
  repair,
  onSave,
  canEdit = false
}) {

  const [formData, setFormData] = useState({
    diagnosis: repair.diagnosis || "",
    repairNotes: repair.repairNotes || ""
  });

  const [message, setMessage] = useState("");

  const isClosed = ["Completed", "Cancelled"].includes(
    repair.status
  );

  const hasChanges =
    formData.diagnosis.trim() !== (repair.diagnosis || "") ||
    formData.repairNotes.trim() !== (repair.repairNotes || "");

  const canSubmit =
    canEdit &&
    !isClosed &&
    formData.diagnosis.trim() &&
    hasChanges;

  // Update form data when an input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
  };

  // Validate and submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!canSubmit) return;

    onSave({
      diagnosis: formData.diagnosis.trim(),
      repairNotes: formData.repairNotes.trim()
    });

    setMessage("Diagnosis saved.");
  };

  return (
    <section className="repair-work-card">

      <div className="repair-work-card-header">

        <div className="repair-work-card-icon purple">
          <Stethoscope size={19} />
        </div>

        <div>
          <h3>Diagnosis & Notes</h3>
          <p>Record what you found and what was done</p>
        </div>

      </div>

      <div className="diagnosis-problem">
        <span>Reported Problem</span>
        <p>{repair.problem}</p>
      </div>

      <form
        className="diagnosis-form"
        onSubmit={handleSubmit}
      >

        <label htmlFor="repair-diagnosis">
          Diagnosis <span>*</span>
        </label>

        <textarea
          id="repair-diagnosis"
          name="diagnosis"
          rows={3}
          value={formData.diagnosis}
          onChange={handleChange}
          placeholder="Describe the cause of the problem..."
          disabled={!canEdit || isClosed}
          required
        />

        <label htmlFor="repair-notes">
          Repair Notes
        </label>

        <textarea
          id="repair-notes"
          name="repairNotes"
          rows={3}
          value={formData.repairNotes}
          onChange={handleChange}
          placeholder="Steps taken, tests performed, recommendations..."
          disabled={!canEdit || isClosed}
        />

        {message && (
          <p className="repair-work-success" role="status">
            <CircleCheck size={15} />
            {message}
          </p>
        )}

        <button
          type="submit"
          className="repair-work-button"
          disabled={!canSubmit}
        >
          <Save size={15} />
          Save Diagnosis
        </button>

      </form>

    </section>
  );
}

export default DiagnosisForm;
