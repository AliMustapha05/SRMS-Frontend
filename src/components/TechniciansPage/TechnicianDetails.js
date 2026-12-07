import React, { useState, useEffect } from "react";

import {
  X,
  Pencil,
  Mail,
  Phone,
  LockKeyhole,
  BriefcaseBusiness,
  ClipboardList,
  Info
} from "lucide-react";

import TechnicianAvatar from "./TechnicianAvatar";

import {
  technicianPermissions,
  getActiveTechnicianRepairs,
  getWorkloadPercentage
} from "../../data/techniciansData";

import {
  devicesData
} from "../../data/devicesData";

import "../../styles/TechniciansPage/TechnicianDetails.css";

// Technician Details component
function TechnicianDetails({
  technician,
  onClose,
  onEdit
}) {
  const [showAll, setShowAll] = useState(false);

  const technicianId = technician?.id;

  useEffect(() => {
    setShowAll(false);
  }, [technicianId]);

  if (!technician) return null;

  const assignedRepairs = getActiveTechnicianRepairs(
    technician.id
  );

  const workload = assignedRepairs.length;

  const percentage = getWorkloadPercentage(technician);

  const displayedRepairs = showAll
    ? assignedRepairs
    : assignedRepairs.slice(0, 3);

  return (
    <aside className="technician-details-panel">

      <div className="technician-details-header">

        <h3>Technician Details</h3>

        <div className="technician-details-actions">

          <button
            className="technician-details-edit"
            onClick={() => onEdit(technician)}
          >
            <Pencil size={14} />
            Edit
          </button>

          <button
            className="technician-details-close"
            onClick={onClose}
            aria-label="Close technician details"
          >
            <X size={18} />
          </button>

        </div>

      </div>

      {/* Technician Profile */}

      <div className="technician-profile">

        <TechnicianAvatar
          name={technician.name}
          large
        />

        <div className="technician-profile-info">

          <h3>{technician.name}</h3>

          <span className="technician-role-badge">
            {technician.role}
          </span>

          <span
            className={`technician-status ${
              technician.status.toLowerCase()
            }`}
          >
            {technician.status}
          </span>

          <p>
            <Mail size={14} />
            {technician.email}
          </p>

          <p>
            <Phone size={14} />
            {technician.phone}
          </p>

        </div>

      </div>

      {/* Role and Permissions */}

      <section className="technician-details-section">

        <h4>
          <LockKeyhole size={15} />
          Role & Permissions
        </h4>

        <div className="technician-permissions">

          <div className="technician-permission-icon">
            <LockKeyhole size={19} />
          </div>

          <div>

            <strong>{technician.role}</strong>

            <p>
              {technicianPermissions[technician.role] ||
                "No permissions configured."}
            </p>

          </div>

        </div>

      </section>

      {/* Current Workload */}

      <section className="technician-details-section">

        <h4>
          <BriefcaseBusiness size={15} />
          Current Workload
        </h4>

        <div className="technician-workload-details">

          <div
            className="technician-workload-circle"
            style={{
              background: `conic-gradient(
                #0879ed ${Math.min(percentage, 100)}%,
                #e8edf5 0
              )`
            }}
          >

            <div>
              <strong>{percentage}%</strong>
            </div>

          </div>

          <div className="technician-workload-summary">

            <strong>
              {workload} / {technician.capacity}
            </strong>

            <p>Assigned Repairs</p>

            <div className="technician-progress">

              <div
                style={{
                  width: `${Math.min(percentage, 100)}%`
                }}
              />

            </div>

          </div>

        </div>

      </section>

      {/* Currently Assigned Repairs */}

      <section className="technician-details-section">

        <div className="technician-section-heading">

          <h4>
            <ClipboardList size={15} />
            Currently Assigned Repairs
          </h4>

          {assignedRepairs.length > 3 && (
            <button
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "Show Less" : "View All"}
            </button>
          )}

        </div>

        {displayedRepairs.map((repair) => {

          const device = devicesData.find(
            (item) => item.id === repair.deviceId
          );

          return (
            <div
              className="technician-repair-item"
              key={repair.id}
            >

              <div className="technician-repair-info">

                <strong>{repair.id}</strong>

                <p>
                  {device
                    ? `${device.type} - ${device.brand} ${device.model}`
                    : "Unknown device"}
                </p>

              </div>

              <span
                className={`technician-repair-status ${
                  repair.status
                    .toLowerCase()
                    .replaceAll(" ", "-")
                }`}
              >
                {repair.status}
              </span>

            </div>
          );
        })}

        {assignedRepairs.length === 0 && (
          <p className="technician-no-repairs">
            No currently assigned repairs.
          </p>
        )}

      </section>

      <div className="technician-workload-note">

        <Info size={18} />

        <p>
          Current workload is based on active repair
          tickets assigned to this technician.
        </p>

      </div>

    </aside>
  );
}

export default TechnicianDetails;