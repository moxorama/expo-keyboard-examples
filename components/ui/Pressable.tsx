import {
  TouchableOpacity,
  type TouchableOpacityProps,
} from "react-native";

interface PressableProps extends TouchableOpacityProps {
  children: React.ReactNode;
}

export function Pressable({ children, style, ...props }: PressableProps) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={style} {...props}>
      {children}
    </TouchableOpacity>
  );
}
