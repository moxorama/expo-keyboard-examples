import {
  ScrollView as RNScrollView,
  type ScrollViewProps,
  type ViewStyle,
} from "react-native";

interface ScrollViewComponentProps extends ScrollViewProps {
  flex?: ViewStyle["flex"];
  padding?: ViewStyle["padding"];
  paddingTop?: ViewStyle["paddingTop"];
  paddingBottom?: ViewStyle["paddingBottom"];
}

export function ScrollView({
  flex,
  padding,
  paddingTop,
  paddingBottom,
  contentContainerStyle,
  style,
  ...props
}: ScrollViewComponentProps) {
  return (
    <RNScrollView
      contentContainerStyle={[
        {
          flex: flex,
          padding,
          paddingTop,
          paddingBottom,
        },
        contentContainerStyle,
      ]}
      style={style}
      {...props}
    />
  );
}
