import { useState } from "react";
import {
  Box,
  Input,
  InputField,
  Text,
  VStack,
  Button,
  ButtonText,
  Heading,
} from "@/components/ui";

export default function FormSheetScreen() {
  const [value, setValue] = useState("");

  return (
    <Box padding={16}>
      <VStack space="lg">
        <Heading size="lg" color="gray.900">
          Form Sheet
        </Heading>
        <Text size="md" color="gray.600">
          Native form sheet with keyboard handling.
        </Text>

        <Box height={100} backgroundColor="blue.100" />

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
  );
}
