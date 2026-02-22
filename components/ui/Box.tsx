import { View, type ViewProps, type ViewStyle } from "react-native";

// GlueStack color tokens mapping
const colorMap: Record<string, string> = {
  "gray.50": "#f9fafb",
  "gray.100": "#f3f4f6",
  "gray.200": "#e5e7eb",
  "gray.300": "#d1d5db",
  "gray.400": "#9ca3af",
  "gray.500": "#6b7280",
  "gray.600": "#4b5563",
  "gray.700": "#374151",
  "gray.800": "#1f2937",
  "gray.900": "#111827",
  "blue.50": "#eff6ff",
  "blue.100": "#dbeafe",
  "blue.200": "#bfdbfe",
  "blue.300": "#93c5fd",
  "blue.400": "#60a5fa",
  "blue.500": "#3b82f6",
  "blue.600": "#2563eb",
  "blue.700": "#1d4ed8",
  "blue.800": "#1e40af",
  "blue.900": "#1e3a8a",
  "green.50": "#f0fdf4",
  "green.100": "#dcfce7",
  "green.200": "#bbf7d0",
  "green.300": "#86efac",
  "green.400": "#4ade80",
  "green.500": "#22c55e",
  "green.600": "#16a34a",
  "green.700": "#15803d",
  "green.800": "#166534",
  "green.900": "#14532d",
  "red.50": "#fef2f2",
  "red.100": "#fee2e2",
  "red.200": "#fecaca",
  "red.300": "#fca5a5",
  "red.400": "#f87171",
  "red.500": "#ef4444",
  "red.600": "#dc2626",
  "red.700": "#b91c1c",
  "red.800": "#991b1b",
  "red.900": "#7f1d1d",
};

function resolveColor(color: ViewStyle["backgroundColor"]): string {
  if (typeof color !== "string") return color as string || "transparent";
  return colorMap[color] || color;
}

interface BoxProps extends ViewProps {
  flex?: ViewStyle["flex"];
  justifyContent?: ViewStyle["justifyContent"];
  alignItems?: ViewStyle["alignItems"];
  backgroundColor?: ViewStyle["backgroundColor"];
  padding?: ViewStyle["padding"];
  paddingTop?: ViewStyle["paddingTop"];
  paddingBottom?: ViewStyle["paddingBottom"];
  paddingHorizontal?: ViewStyle["paddingHorizontal"];
  paddingVertical?: ViewStyle["paddingVertical"];
  margin?: ViewStyle["margin"];
  marginTop?: ViewStyle["marginTop"];
  marginBottom?: ViewStyle["marginBottom"];
  width?: ViewStyle["width"];
  height?: ViewStyle["height"];
  maxWidth?: ViewStyle["maxWidth"];
  borderWidth?: ViewStyle["borderWidth"];
  borderColor?: ViewStyle["borderColor"];
  borderTopWidth?: ViewStyle["borderTopWidth"];
  borderTopColor?: ViewStyle["borderTopColor"];
  borderRadius?: ViewStyle["borderRadius"];
}

export function Box({
  flex,
  justifyContent,
  alignItems,
  backgroundColor,
  padding,
  paddingTop,
  paddingBottom,
  paddingHorizontal,
  paddingVertical,
  margin,
  marginTop,
  marginBottom,
  width,
  height,
  maxWidth,
  borderWidth,
  borderColor,
  borderTopWidth,
  borderTopColor,
  borderRadius,
  style,
  ...props
}: BoxProps) {
  return (
    <View
      style={[
        {
          flex,
          justifyContent,
          alignItems,
          backgroundColor: backgroundColor ? resolveColor(backgroundColor) : undefined,
          padding,
          paddingTop,
          paddingBottom,
          paddingHorizontal,
          paddingVertical,
          margin,
          marginTop,
          marginBottom,
          width,
          height,
          maxWidth,
          borderWidth,
          borderColor: borderColor ? resolveColor(borderColor) : undefined,
          borderTopWidth,
          borderTopColor: borderTopColor ? resolveColor(borderTopColor) : undefined,
          borderRadius,
        },
        style,
      ]}
      {...props}
    />
  );
}
