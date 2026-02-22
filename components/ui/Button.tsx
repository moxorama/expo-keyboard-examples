import {
  TouchableOpacity,
  Text,
  type TouchableOpacityProps,
  type TextProps,
  type ViewStyle,
} from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  marginTop?: ViewStyle["marginTop"];
  marginBottom?: ViewStyle["marginBottom"];
}

interface ButtonTextProps extends TextProps {
  children: React.ReactNode;
}

const sizeMap = {
  sm: { padding: 8, fontSize: 14 },
  md: { padding: 12, fontSize: 16 },
  lg: { padding: 16, fontSize: 18 },
};

export function Button({
  variant = "solid",
  size = "md",
  marginTop,
  marginBottom,
  style,
  children,
  ...props
}: ButtonProps) {
  const sizeStyles = sizeMap[size];

  const variantStyles =
    variant === "solid"
      ? {
          backgroundColor: "#3b82f6",
          borderWidth: 0,
        }
      : variant === "outline"
        ? {
            backgroundColor: "transparent",
            borderWidth: 1,
            borderColor: "#3b82f6",
          }
        : {
            backgroundColor: "transparent",
            borderWidth: 0,
          };

  return (
    <TouchableOpacity
      style={[
        {
          paddingVertical: sizeStyles.padding,
          paddingHorizontal: sizeStyles.padding * 2,
          borderRadius: 8,
          alignItems: "center",
          justifyContent: "center",
          marginTop,
          marginBottom,
          ...variantStyles,
        },
        style,
      ]}
      activeOpacity={0.8}
      {...props}
    >
      {children}
    </TouchableOpacity>
  );
}

export function ButtonText({ style, children, ...props }: ButtonTextProps) {
  return (
    <Text
      style={[
        {
          color: "white",
          fontSize: 16,
          fontWeight: "600",
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
}
