import React from "react";

// Technician Avatar component
function TechnicianAvatar({ name, large = false }) {
  const initials = (name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <div
      className={`technician-avatar ${
        large ? "technician-avatar-large" : ""
      }`}
    >
      {initials || "T"}
    </div>
  );
}

export default TechnicianAvatar;