import React from "react";

import {
  Building2,
  ReceiptText,
  Bell,
  Wrench,
  ShieldCheck,
  ChevronRight
} from "lucide-react";

import {
  settingsNavigation
} from "../../data/settingsData";

const icons = {
  Building2,
  ReceiptText,
  Bell,
  Wrench,
  ShieldCheck
};

// Settings Navigation component
function SettingsNavigation({
  activeTab,
  onTabChange
}) {
  return (
    <aside className="settings-navigation">

      <h3>Settings</h3>

      {settingsNavigation.map((item) => {
        const Icon = icons[item.icon];

        return (
          <button
            key={item.id}
            type="button"
            className={`settings-nav-item ${
              activeTab === item.id ? "active" : ""
            }`}
            onClick={() => onTabChange(item.id)}
            aria-pressed={activeTab === item.id}
          >
            <div className="settings-nav-icon">
              <Icon size={20} />
            </div>

            <div className="settings-nav-info">
              <strong>{item.label}</strong>

              <small>{item.description}</small>
            </div>

            <ChevronRight size={16} />
          </button>
        );
      })}

    </aside>
  );
}

export default SettingsNavigation;