import React from "react";

import {
  Package,
  PackagePlus,
  Trash2
} from "lucide-react";

import {
  getRepairParts,
  formatInventoryPrice
} from "../../data/inventoryData";

import "../../styles/TechnicianRepairs/PartsUsed.css";

// Parts Used component
function PartsUsed({
  repair,
  parts,
  onAddPart,
  onRemovePart,
  canUseParts = false
}) {

  const partsUsed = getRepairParts(repair.partsUsed, parts);

  const totalCost = partsUsed.reduce(
    (sum, part) => sum + part.total,
    0
  );

  const isClosed = ["Completed", "Cancelled"].includes(
    repair.status
  );

  const canChangeParts = canUseParts && !isClosed;

  return (
    <section className="repair-work-card">

      <div className="repair-work-card-header">

        <div className="repair-work-card-icon green">
          <Package size={19} />
        </div>

        <div>
          <h3>Parts Used</h3>
          <p>Spare parts taken from inventory</p>
        </div>

      </div>

      <div className="parts-used-list">

        {partsUsed.map((part) => (
          <div
            className="parts-used-item"
            key={part.partId}
          >

            <div className="parts-used-info">
              <strong>{part.name}</strong>

              <small>
                {part.partId} · {part.category}
              </small>
            </div>

            <div className="parts-used-quantity">
              <strong>× {part.quantity}</strong>

              <small>{formatInventoryPrice(part.total)}</small>
            </div>

            {canChangeParts && (
              <button
                type="button"
                className="parts-used-remove"
                onClick={() => onRemovePart(part.partId)}
                aria-label={`Remove ${part.name}`}
              >
                <Trash2 size={15} />
              </button>
            )}

          </div>
        ))}

        {partsUsed.length === 0 && (
          <p className="parts-used-empty">
            No parts recorded for this repair.
          </p>
        )}

      </div>

      <div className="parts-used-total">
        <span>Total Parts Cost</span>
        <strong>{formatInventoryPrice(totalCost)}</strong>
      </div>

      {canChangeParts && (
        <button
          type="button"
          className="repair-work-button secondary"
          onClick={onAddPart}
        >
          <PackagePlus size={16} />
          Add Part
        </button>
      )}

    </section>
  );
}

export default PartsUsed;
