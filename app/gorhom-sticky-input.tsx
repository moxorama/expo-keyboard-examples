import { useCallback, useMemo, useRef, useState } from "react";
import { Keyboard, TextInput as RNTextInput } from "react-native";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  Box,
  Button,
  ButtonText,
  Heading,
  Input,
  InputField,
  ScrollView,
  Text,
  VStack,
} from "@/components/ui";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
  KEYBOARD_STATUS,
  useBottomSheetInternal,
} from "@gorhom/bottom-sheet";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import {
  KeyboardStickyView,
  useReanimatedKeyboardAnimation,
} from "react-native-keyboard-controller";
import Animated, {
  Easing,
  useAnimatedReaction,
  useSharedValue,
  type SharedValue,
} from "react-native-reanimated";

// Minimal bridge component that syncs keyboard height from
// react-native-keyboard-controller into the bottom sheet's internal
// animatedKeyboardState. Must live inside <BottomSheet> to access context.
function KeyboardSync({
  keyboardHeight,
}: {
  keyboardHeight: SharedValue<number>;
}) {
  const { animatedKeyboardState } = useBottomSheetInternal();
  const prevHeight = useSharedValue(0);

  useAnimatedReaction(
    () => keyboardHeight.value,
    (currentHeight) => {
      "worklet";
      const absoluteHeight = Math.abs(currentHeight);
      const wasVisible = prevHeight.value > 0;
      const isVisible = absoluteHeight > 0;

      // Only update duration/easing when keyboard starts showing/hiding
      const isTransitioning = wasVisible !== isVisible;

      animatedKeyboardState.set((state) => ({
        ...state,
        height: absoluteHeight,
        heightWithinContainer: absoluteHeight,
        status: isVisible ? KEYBOARD_STATUS.SHOWN : KEYBOARD_STATUS.HIDDEN,
        // Provide animation metadata for smooth footer transitions
        duration: isTransitioning ? 250 : state.duration,
        easing: isTransitioning ? Easing.out(Easing.ease) : state.easing,
      }));

      prevHeight.value = absoluteHeight;
    },
  );

  return null;
}

export default function GorhomStickyInputScreen() {
  const [value, setValue] = useState("");
  const headerHeight = useHeaderHeight();
  const inputRef = useRef<RNTextInput>(null);

  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ["60%"], []);

  const { height: keyboardHeight } = useReanimatedKeyboardAnimation();

  const handleSheetChanges = useCallback((index: number) => {
    if (index === 0) {
      Keyboard.dismiss();
    }
  }, []);

  const handleClosePress = useCallback(() => {
    bottomSheetRef.current?.close();
  }, []);

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    [],
  );

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Box flex={1} backgroundColor="white">
        <ScrollView padding={24} paddingTop={headerHeight + 24}>
          <VStack space="lg" marginBottom={24}>
            <Heading size="xl" color="gray.900">
              Gorhom Bottom Sheet with Sticky Input
            </Heading>
            <Text size="md" color="gray.600">
              Bottom sheet with sticky input at bottom using KeyboardStickyView.
              Tap the button below to open the bottom sheet.
            </Text>
          </VStack>

          <Button
            onPress={() => bottomSheetRef.current?.expand()}
            marginBottom={24}
          >
            <ButtonText>Open Bottom Sheet</ButtonText>
          </Button>

          <VStack space="md">
            <Text size="sm" color="gray.500">
              The bottom sheet includes:
            </Text>
            <VStack space="sm" paddingLeft={16}>
              <Text size="sm" color="gray.600">
                • Sticky input at bottom (KeyboardStickyView)
              </Text>
              <Text size="sm" color="gray.600">
                • Keyboard-aware handling via react-native-keyboard-controller
              </Text>
              <Text size="sm" color="gray.600">
                • Backdrop tap to dismiss
              </Text>
            </VStack>
          </VStack>
        </ScrollView>

        <BottomSheet
          index={-1}
          ref={bottomSheetRef}
          snapPoints={snapPoints}
          onChange={handleSheetChanges}
          backdropComponent={renderBackdrop}
          enablePanDownToClose
          android_keyboardInputMode="adjustResize"
          keyboardBehavior="interactive"
          keyboardBlurBehavior="restore"
        >
          <KeyboardSync keyboardHeight={keyboardHeight} />
          <BottomSheetView style={{ flex: 1 }}>
            <Box flex={1}>
              <ScrollView flex={1} padding={24}>
                <VStack space="lg">
                  <Heading size="lg" color="gray.900">
                    Bottom Sheet Content
                  </Heading>
                  <Text size="md" color="gray.600">
                    This is a bottom sheet using KeyboardStickyView for the
                    input at the bottom. When you focus the input, the keyboard
                    will appear and the input will stick to the top of it.
                  </Text>

                  <Box height={200} />

                  <Text size="sm" color="gray.500">
                    Scroll to see more content above the sticky input.
                  </Text>

                  <Box height={200} />
                </VStack>
              </ScrollView>

              <KeyboardStickyView>
                <Box
                  padding={16}
                  backgroundColor="white"
                  borderTopWidth={1}
                  borderColor="gray.200"
                >
                  <VStack space="md">
                    <Input variant="outline" size="lg">
                      <InputField
                        ref={inputRef}
                        placeholder="Type your message..."
                        value={value}
                        onChangeText={setValue}
                      />
                    </Input>

                    <Button onPress={handleClosePress}>
                      <ButtonText>Close Bottom Sheet</ButtonText>
                    </Button>
                  </VStack>
                </Box>
              </KeyboardStickyView>
            </Box>
          </BottomSheetView>
        </BottomSheet>
      </Box>
    </GestureHandlerRootView>
  );
}
