import { useState, useRef, useEffect } from "react";
import { useHeaderHeight } from "@react-navigation/elements";
import { TextInput, View } from "react-native";
import {
  Box,
  Input,
  InputField,
  Text,
  VStack,
  Button,
  ButtonText,
} from "@/components/ui";

export default function AutoFocusScreen() {
  const [value, setValue] = useState("");
  const [screenHeight, setScreenHeight] = useState(0);
  const headerHeight = useHeaderHeight();
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "white" }}>
      <Box
        flex={1}
        padding={24}
        paddingTop={headerHeight + 24}
        onLayout={(event) => {
          setScreenHeight(event.nativeEvent.layout.height);
        }}
      >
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
            Auto Focus
          </Text>

          <Text size="sm" color="gray.600" textAlign="center">
            Input is automatically focused when screen opens.
          </Text>

          <Box marginTop={32}>
            <Input variant="outline" size="lg">
              <InputField
                ref={inputRef}
                placeholder="Type something..."
                value={value}
                onChangeText={setValue}
              />
            </Input>
          </Box>

          <Button marginTop={16} onPress={() => {}}>
            <ButtonText>Submit</ButtonText>
          </Button>
        </VStack>
      </Box>
    </View>
  );
}
