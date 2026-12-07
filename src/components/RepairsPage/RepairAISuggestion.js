import React from "react";
import { BrainCircuit } from "lucide-react";

import "../../styles/RepairsPage/RepairAISuggestion.css";

// Repair AI Suggestion component
function RepairAISuggestion({ suggestions = [] }) {

  return (
    <div className="repair-ai-card">

      <div className="repair-ai-heading">
        <BrainCircuit size={17} />

        <h4>AI Suggestion</h4>

        <span>AI</span>
      </div>

      {suggestions.length > 0 ? (
        <>
          <strong>Possible causes and checks:</strong>

          <ul>
            {suggestions.map((suggestion, index) => (
              <li key={index}>{suggestion}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>No suggestions available for this repair.</p>
      )}

      <small>
        Demo suggestions only. The final diagnosis must
        be determined by the technician.
      </small>

    </div>
  );
}

export default RepairAISuggestion;