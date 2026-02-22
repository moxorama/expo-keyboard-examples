import React, { forwardRef } from "react";
import {
  View,
  TextInput,
  type ViewProps,
  type TextInputProps,
  type ViewStyle,
} from "react-native";

interface InputProps extends ViewProps {
  variant?: "outline" | "filled" | "underlined";
  size?: "sm" | "md" | "lg";
}

interface InputFieldProps extends TextInputProps {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}

const sizeMap = {
  sm: { padding: 8, fontSize: 14 },
  md: { padding: 12, fontSize: 16 },
  lg: { padding: 16, fontSize: 18 },
};

export function Input({
  variant = "outline",
  size = "md",
  style,
  children,
  ...props
}: InputProps) {
  const sizeStyles = sizeMap[size];

  const variantStyles: ViewStyle =
    variant === "outline"
      ? {
          borderWidth: 1,
          borderColor: "#d1d5db",
          borderRadius: 8,
          backgroundColor: "white",
        }
      : variant === "filled"
        ? {
            backgroundColor: "#f3f4f6",
            borderRadius: 8,
          }
        : {
            borderBottomWidth: 1,
            borderBottomColor: "#d1d5db",
          };

  return (
    <View
      style={[
        {
          ...variantStyles,
          paddingHorizontal: sizeStyles.padding,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </View>
  );
}

export const InputField = forwardRef<TextInput, InputFieldProps>(
  function InputField({ placeholder, value, onChangeText, style, ...props }, ref) {
    return (
      <TextInput
        ref={ref}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        style={[
          {
            paddingVertical: 12,
            fontSize: 16,
            color: "#111827",
          },
          style,
        ]}
        placeholderTextColor="#9ca3af"
        {...props}
      />
    );
  }
);
