import React from "react";

import {
  Building2,
  Clock3
} from "lucide-react";

// General Settings component
function GeneralSettings({ data, onChange }) {

  // Update form data when an input changes
  const handleChange = (e) => {
    onChange(e.target.name, e.target.value);
  };

  return (
    <>
      <div className="settings-panel-heading">
        <div className="settings-heading-icon">
          <Building2 size={24} />
        </div>

        <div>
          <h2>General Settings</h2>

          <p>
            Manage your business information and
            contact details.
          </p>
        </div>
      </div>

      <section className="settings-section">

        <h3>Business Information</h3>

        <div className="settings-form-grid">

          <label>
            Business Name

            <input
              name="businessName"
              value={data.businessName}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Business Email

            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone Number

            <input
              type="tel"
              name="phone"
              value={data.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Website

            <input
              type="url"
              name="website"
              value={data.website}
              onChange={handleChange}
              placeholder="https://example.com"
            />
          </label>

          <label className="settings-full-width">
            Business Address

            <textarea
              name="address"
              value={data.address}
              onChange={handleChange}
              rows={3}
              required
            />
          </label>

        </div>

      </section>

      <section className="settings-section">

        <h3>
          <Clock3 size={18} />
          Working Hours
        </h3>

        <div className="settings-form-grid">

          <label>
            Opening Time

            <input
              type="time"
              name="openingTime"
              value={data.openingTime}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Closing Time

            <input
              type="time"
              name="closingTime"
              value={data.closingTime}
              onChange={handleChange}
              required
            />
          </label>

        </div>

      </section>
    </>
  );
}

export default GeneralSettings;