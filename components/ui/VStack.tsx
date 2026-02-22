import { View, type ViewProps, type ViewStyle } from "react-native";

interface VStackProps extends ViewProps {
  space?: "xs" | "sm" | "md" | "lg" | "xl" | number;
  flex?: ViewStyle["flex"];
  width?: ViewStyle["width"];
  maxWidth?: ViewStyle["maxWidth"];
  marginBottom?: ViewStyle["marginBottom"];
  paddingLeft?: ViewStyle["paddingLeft"];
}

const spaceMap = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
};

export function VStack({
  space,
  flex,
  width,
  maxWidth,
  marginBottom,
  paddingLeft,
  style,
  children,
  ...props
}: VStackProps) {
  const gap = typeof space === "number" ? space : spaceMap[space || "md"];

  return (
    <View
      style={[
        {
          flexDirection: "column",
          gap,
          flex,
          width,
          maxWidth,
          marginBottom,
          paddingLeft,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}
