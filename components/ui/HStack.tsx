import { View, type ViewProps, type ViewStyle } from "react-native";

interface HStackProps extends ViewProps {
  space?: "xs" | "sm" | "md" | "lg" | "xl" | number;
  justifyContent?: ViewStyle["justifyContent"];
  alignItems?: ViewStyle["alignItems"];
  flex?: ViewStyle["flex"];
}

const spaceMap = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export function HStack({
  space,
  justifyContent,
  alignItems,
  flex,
  style,
  children,
  ...props
}: HStackProps) {
  const gap = typeof space === "number" ? space : spaceMap[space || "md"];

  return (
    <View
      style={[
        {
          flexDirection: "row",
          gap,
          justifyContent,
          alignItems,
          flex,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
