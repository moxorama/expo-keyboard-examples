import { useState } from "react";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  KeyboardControllerView,
  KeyboardStickyView,
} from "react-native-keyboard-controller";
import {
  Box,
  Input,
  InputField,
  Text,
  VStack,
  Button,
  ButtonText,
  ScrollView,
} from "@/components/ui";

export default function KeyboardControllerScreen() {
  const [value, setValue] = useState("");
  const [screenHeight, setScreenHeight] = useState(0);
  const headerHeight = useHeaderHeight();

  return (
    <KeyboardControllerView style={{ flex: 1 }}>
      <Box
        flex={1}
        backgroundColor="white"
        onLayout={(event) => {
          setScreenHeight(event.nativeEvent.layout.height);
        }}
      >
        <ScrollView flex={1} padding={24} paddingTop={headerHeight + 24}>
          <VStack space="lg" width="100%" maxWidth={400}>
            <Text size="sm" color="gray.500" textAlign="center">
              Screen height: {Math.round(screenHeight)}px
            </Text>

            <Text
              size="lg"
              fontWeight="600"
              color="gray.900"
              textAlign="center"
            >
              Keyboard Controller
            </Text>

            <Text size="sm" color="gray.600" textAlign="center">
              Using react-native-keyboard-controller with KeyboardStickyView.
              The submit button sticks to the keyboard.
            </Text>

            <Box marginTop={32}>
              <Input variant="outline" size="lg">
                <InputField
                  placeholder="Type something..."
                  value={value}
                  onChangeText={setValue}
                />
              </Input>
            </Box>

            <Box height={200} />
          </VStack>
        </ScrollView>

        <KeyboardStickyView>
          <Box
            padding={24}
            backgroundColor="white"
            borderTopWidth={1}
            borderTopColor="gray.200"
          >
            <Button onPress={() => {}}>
              <ButtonText>Submit</ButtonText>
            </Button>
          </Box>
        </KeyboardStickyView>
      </Box>
    </KeyboardControllerView>
  );
}
