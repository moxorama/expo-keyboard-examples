import { useState } from "react";
import { useHeaderHeight } from "@react-navigation/elements";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { Box, Input, InputField, Text, VStack } from "@/components/ui";

export default function KeyboardAwareScrollScreen() {
  const [screenHeight, setScreenHeight] = useState(0);
  const headerHeight = useHeaderHeight();

  return (
    <KeyboardAwareScrollView
        bottomOffset={62}
        contentContainerStyle={{
          gap: 16,
          padding: 24,
          paddingTop: headerHeight + 24,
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
            KeyboardAwareScrollView
          </Text>

          <Text size="sm" color="gray.600" textAlign="center">
            Example from Expo docs. Automatically scrolls to keep focused input
            visible when keyboard appears.
          </Text>

          <Box
            onLayout={(event) => {
              setScreenHeight(event.nativeEvent.layout.height);
            }}
          >
            <VStack space="md">
              <Input variant="outline" size="lg">
                <InputField placeholder="First name..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="Last name..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="Email..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="Phone..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="Address..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="City..." />
              </Input>

              <Input variant="outline" size="lg">
                <InputField placeholder="Country..." />
              </Input>
            </VStack>
          </Box>
        </VStack>
      </KeyboardAwareScrollView>
  );
}
