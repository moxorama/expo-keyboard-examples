import { useState } from "react";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  Box,
  Input,
  InputField,
  Text,
  VStack,
  Button,
  ButtonText,
} from "@/components/ui";

export default function NoHandlingScreen() {
  const [value, setValue] = useState("");
  const [screenHeight, setScreenHeight] = useState(0);
  const headerHeight = useHeaderHeight();

  return (
    <Box
      flex={1}
      justifyContent="flex-end"
      alignItems="center"
      backgroundColor="white"
      padding={24}
      paddingTop={headerHeight + 24}
      paddingBottom={100}
      onLayout={(event) => {
        setScreenHeight(event.nativeEvent.layout.height);
      }}
    >
      <VStack space="lg" width="100%" maxWidth={400}>
        <Text size="sm" color="gray.500" textAlign="center">
          Screen height: {Math.round(screenHeight)}px
        </Text>

        <Text size="lg" fontWeight="600" color="gray.900" textAlign="center">
          No Keyboard Handling
        </Text>

        <Text size="sm" color="gray.600" textAlign="center">
          This example has NO KeyboardAvoidingView. When the keyboard opens,
          the input may be covered on smaller screens.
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

        <Button marginTop={16} onPress={() => {}} >
          <ButtonText>Submit</ButtonText>
        </Button>
      </VStack>
    </Box>
  );
}
