import { Text, type TextProps, type TextStyle } from "react-native";

interface HeadingProps extends TextProps {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | number;
  color?: TextStyle["color"];
}

const sizeMap = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 24,
  "2xl": 30,
  "3xl": 36,
};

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
};

function resolveColor(color: TextStyle["color"]): string {
  if (typeof color !== "string") return "#000";
  return colorMap[color] || color;
}

export function Heading({
  size,
  color,
  style,
  children,
  ...props
}: HeadingProps) {
  const fontSize = typeof size === "number" ? size : sizeMap[size || "lg"];
  const resolvedColor = color ? resolveColor(color) : "#000";

  return (
    <Text
      style={[
        {
          fontSize,
          color: resolvedColor,
          fontWeight: "700",
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}
