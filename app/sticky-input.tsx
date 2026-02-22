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

export default function StickyInputScreen() {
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
              Sticky Input
            </Text>

            <Text size="sm" color="gray.600" textAlign="center">
              The input field is inside KeyboardStickyView, so it moves with
              the keyboard. Only the content above scrolls.
            </Text>

            <Box height={400} />
          </VStack>
        </ScrollView>

        <KeyboardStickyView>
          <Box
            padding={24}
            backgroundColor="white"
            borderTopWidth={1}
            borderTopColor="gray.200"
          >
            <VStack space="md">
              <Input variant="outline" size="lg">
                <InputField
                  placeholder="Type something..."
                  value={value}
                  onChangeText={setValue}
                />
              </Input>

              <Button onPress={() => {}}>
                <ButtonText>Submit</ButtonText>
              </Button>
            </VStack>
          </Box>
        </KeyboardStickyView>
      </Box>
    </KeyboardControllerView>
  );
}
