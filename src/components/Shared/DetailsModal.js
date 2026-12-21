import React, { useEffect } from "react";
import { createPortal } from "react-dom";

import "../../styles/Shared/DetailsModal.css";

// Details Modal component
// Shows a details panel (customer, device, invoice, ...) as a pop-up
// form in the middle of the page, like the Add and Edit forms.
function DetailsModal({ onClose, children }) {

  // Close with the Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Close when clicking the dark background (not the form itself)
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  // Render at the end of the page so the layout cannot affect it
  return createPortal(
    <div
      className="details-modal-overlay"
      onMouseDown={handleOverlayClick}
    >
      <div
        className="details-modal"
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>,
    document.body
  );
}

export default DetailsModal;
