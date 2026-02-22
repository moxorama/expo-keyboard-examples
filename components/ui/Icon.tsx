import { Ionicons } from "@expo/vector-icons";
import { type ComponentProps } from "react";

interface IconProps {
  as?: React.ComponentType<any>;
  name?: string;
  color?: string;
  size?: number;
}

export function Icon({ as: IconComponent, name, color, size = 24 }: IconProps) {
  if (IconComponent && name) {
    return <IconComponent name={name} color={color} size={size} />;
  }
  return null;
}

// ChevronRight icon component
export function ChevronRightIcon({
  color = "#9ca3af",
  size = 20,
}: {
  color?: string;
  size?: number;
}) {
  return <Ionicons name="chevron-forward" size={size} color={color} />;
}
