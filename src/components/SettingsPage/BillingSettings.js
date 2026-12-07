import React from "react";

import { ReceiptText } from "lucide-react";

import {
  currencies,
  paymentMethods
} from "../../data/settingsData";

// Billing Settings component
function BillingSettings({ data, onChange }) {

  // Update form data when an input changes
  const handleChange = (e) => {
    onChange(e.target.name, e.target.value);
  };

  // Toggle an accepted payment method
  const handlePaymentMethod = (method) => {
    onChange("paymentMethods", {
      ...data.paymentMethods,

      [method]: !data.paymentMethods[method]
    });
  };

  return (
    <>
      <div className="settings-panel-heading">

        <div className="settings-heading-icon">
          <ReceiptText size={24} />
        </div>

        <div>
          <h2>Billing Settings</h2>

          <p>
            Configure invoices, currencies and
            accepted payment methods.
          </p>
        </div>

      </div>

      <section className="settings-section">

        <h3>Invoice Preferences</h3>

        <div className="settings-form-grid">

          <label className="settings-full-width">
            Default Currency

            <select
              name="currency"
              value={data.currency}
              onChange={handleChange}
            >
              {currencies.map((currency) => (
                <option
                  key={currency.value}
                  value={currency.value}
                >
                  {currency.label}
                </option>
              ))}
            </select>
          </label>

          <label>
            Invoice Prefix

            <input
              name="invoicePrefix"
              value={data.invoicePrefix}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <small>
              Example: {data.invoicePrefix}-000001
            </small>
          </label>

          <label>
            Payment Prefix

            <input
              name="paymentPrefix"
              value={data.paymentPrefix}
              onChange={handleChange}
              maxLength={10}
              required
            />

            <small>
              Example: {data.paymentPrefix}-000001
            </small>
          </label>

          <label className="settings-full-width">
            Invoice Footer

            <textarea
              name="invoiceFooter"
              value={data.invoiceFooter}
              onChange={handleChange}
              rows={3}
            />
          </label>

        </div>

      </section>

      <section className="settings-section">

        <h3>Accepted Payment Methods</h3>

        {paymentMethods.map((method) => (
          <div
            className="settings-option-row"
            key={method.id}
          >
            <div>
              <strong>{method.label}</strong>

              <p>{method.description}</p>
            </div>

            <button
              type="button"
              className={`settings-switch ${
                data.paymentMethods[method.id]
                  ? "active"
                  : ""
              }`}
              role="switch"
              aria-label={method.label}
              aria-checked={data.paymentMethods[method.id]}
              onClick={() =>
                handlePaymentMethod(method.id)
              }
            >
              <span />
            </button>

          </div>
        ))}

      </section>
    </>
  );
}

export default BillingSettings;