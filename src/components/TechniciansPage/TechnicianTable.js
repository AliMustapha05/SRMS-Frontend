import React, { useState } from "react";

import {
  MoreVertical,
  Eye,
  Pencil
} from "lucide-react";

import TechnicianAvatar from "./TechnicianAvatar";

import {
  getTechnicianWorkload,
  getWorkloadPercentage
} from "../../data/techniciansData";

import "../../styles/TechniciansPage/TechnicianTable.css";

// Technician Table component
function TechnicianTable({
  technicians,
  selectedId,
  onView,
  onEdit,
  onToggleActive
}) {
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <div className="technician-table-wrapper">

      <table className="technician-table">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Role</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Status</th>
            <th>Active</th>
            <th>Current Workload</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {technicians.map((technician) => {

            const workload = getTechnicianWorkload(
              technician.id
            );

            const percentage = getWorkloadPercentage(
              technician
            );

            return (
              <tr
                key={technician.id}
                className={
                  selectedId === technician.id
                    ? "technician-selected-row"
                    : ""
                }
              >

                <td>{technician.id}</td>

                <td>
                  <button
                    className="technician-name-cell"
                    onClick={() => onView(technician)}
                  >

                    <TechnicianAvatar
                      name={technician.name}
                    />

                    <span>{technician.name}</span>

                  </button>
                </td>

                <td>
                  <span className="technician-role-badge">
                    {technician.role}
                  </span>
                </td>

                <td>{technician.email}</td>

                <td>{technician.phone}</td>

                <td>
                  <span
                    className={`technician-status ${
                      technician.status.toLowerCase()
                    }`}
                  >
                    {technician.status}
                  </span>
                </td>

                <td>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={technician.active}
                    aria-label={`Active account for ${technician.name}`}
                    className={`technician-switch ${
                      technician.active ? "active" : ""
                    }`}
                    onClick={() =>
                      onToggleActive(technician.id)
                    }
                  >
                    <span />
                  </button>
                </td>

                <td>

                  <div className="technician-workload">

                    <span>
                      {workload} / {technician.capacity}
                    </span>

                    <div className="technician-progress">

                      <div
                        className={
                          percentage >= 100
                            ? "workload-full"
                            : ""
                        }
                        style={{
                          width: `${Math.min(
                            percentage,
                            100
                          )}%`
                        }}
                      />

                    </div>

                  </div>

                </td>

                <td className="technician-actions-cell">

                  <button
                    className="technician-action-button"
                    aria-label={`Actions for ${technician.name}`}
                    aria-expanded={
                      openMenu === technician.id
                    }
                    onClick={() =>
                      setOpenMenu(
                        openMenu === technician.id
                          ? null
                          : technician.id
                      )
                    }
                  >
                    <MoreVertical size={18} />
                  </button>

                  {openMenu === technician.id && (
                    <div className="technician-action-menu">

                      <button
                        onClick={() => {
                          onView(technician);
                          setOpenMenu(null);
                        }}
                      >
                        <Eye size={15} />
                        View Details
                      </button>

                      <button
                        onClick={() => {
                          onEdit(technician);
                          setOpenMenu(null);
                        }}
                      >
                        <Pencil size={15} />
                        Edit Technician
                      </button>

                    </div>
                  )}

                </td>

              </tr>
            );
          })}

          {technicians.length === 0 && (
            <tr>
              <td
                colSpan={9}
                className="technician-empty-table"
              >
                No technicians found.
              </td>
            </tr>
          )}

        </tbody>

      </table>

    </div>
  );
}

export default TechnicianTable;