import React from "react";
import { Search } from "lucide-react";

import { deviceTypes } from "../../data/devicesData";

import "../../styles/DevicesPage/DeviceFilters.css";

// Device Filters component
function DeviceFilters({
  devices,
  customers,
  filters,
  onFilterChange,
  onReset
}) {
  const brands = [
    ...new Set(devices.map((device) => device.brand))
  ].sort();

  return (
    <div className="device-filters">

      <div className="device-search">
        <Search size={17} />

        <input
          type="search"
          placeholder="Search by brand, model, serial number or customer..."
          value={filters.search}
          onChange={(e) =>
            onFilterChange("search", e.target.value)
          }
        />
      </div>

      <select
        aria-label="Device type"
        value={filters.type}
        onChange={(e) =>
          onFilterChange("type", e.target.value)
        }
      >
        <option value="all">All Device Types</option>

        {deviceTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <select
        aria-label="Device brand"
        value={filters.brand}
        onChange={(e) =>
          onFilterChange("brand", e.target.value)
        }
      >
        <option value="all">All Brands</option>

        {brands.map((brand) => (
          <option key={brand} value={brand}>
            {brand}
          </option>
        ))}
      </select>

      <select
        aria-label="Device customer"
        value={filters.customer}
        onChange={(e) =>
          onFilterChange("customer", e.target.value)
        }
      >
        <option value="all">All Customers</option>

        {customers.map((customer) => (
          <option key={customer.id} value={customer.id}>
            {customer.name}
          </option>
        ))}
      </select>

      <button
        className="device-reset-button"
        onClick={onReset}
      >
        Reset
      </button>

    </div>
  );
}

export default DeviceFilters;