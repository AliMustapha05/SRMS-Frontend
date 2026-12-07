import React from "react";
import {
  Smartphone,
  Laptop,
  Monitor,
  Tablet,
  Gamepad2
} from "lucide-react";

const icons = {
  Smartphone: Smartphone,
  Laptop: Laptop,
  Desktop: Monitor,
  Tablet: Tablet,
  Other: Gamepad2
};

// Device Icon component
function DeviceIcon({ type, size = 24 }) {
  const Icon = icons[type] || Gamepad2;

  return <Icon size={size} strokeWidth={1.8} />;
}

export default DeviceIcon;