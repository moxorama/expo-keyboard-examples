import { router } from "expo-router";
import { useHeaderHeight } from "@react-navigation/elements";
import {
  Box,
  Heading,
  Pressable,
  ScrollView,
  Text,
  VStack,
  HStack,
  ChevronRightIcon,
} from "@/components/ui";

const examples = [
  {
    id: "no-handling",
    title: "No Keyboard Handling",
    description: "Input without any keyboard handling - see the difference",
  },
  {
    id: "simple-input",
    title: "Simple Input",
    description: "Basic gluestack input with KeyboardAvoidingView",
  },
  {
    id: "keyboard-controller",
    title: "Keyboard Controller",
    description: "Using react-native-keyboard-controller with KeyboardStickyView",
  },
  {
    id: "keyboard-aware-scroll",
    title: "KeyboardAwareScrollView",
    description: "Example from Expo docs using KeyboardAwareScrollView",
  },
  {
    id: "sticky-input",
    title: "Sticky Input",
    description: "Input inside KeyboardStickyView - moves with keyboard",
  },
  {
    id: "auto-focus",
    title: "Auto Focus",
    description: "Auto-focused input with default keyboard padding",
  },
  {
    id: "gorhom-bottom-sheet",
    title: "Gorhom Bottom Sheet",
    description: "Bottom sheet with input and button in footer",
  },
  {
    id: "form-sheet",
    title: "Form Sheet",
    description: "Native form sheet presentation with sticky input",
  },
];

export default function HomeScreen() {
  const headerHeight = useHeaderHeight();

  return (
    <Box flex={1} backgroundColor="white">
      <ScrollView
        padding={16}
        paddingTop={headerHeight + 16}
        paddingBottom={100}
      >
        <VStack space="lg" marginBottom={24}>
          <Heading size="xl" color="gray.900">
            Keyboard Handling Examples
          </Heading>
          <Text size="md" color="gray.600">
            A collection of examples demonstrating various approaches to handle
            the on-screen keyboard in React Native. From simple inputs to complex
            forms with multiple fields.
          </Text>
        </VStack>

        <VStack space="md">
          {examples.map((example) => (
            <Pressable
              key={example.id}
              onPress={() => router.push(`/${example.id}`)}
            >
              <Box
                backgroundColor="white"
                borderWidth={1}
                borderColor="gray.200"
                borderRadius="lg"
                padding={16}
              >
                <HStack justifyContent="space-between" alignItems="center">
                  <VStack flex={1}>
                    <Text
                      fontWeight="600"
                      size="lg"
                      color="gray.900"
                      marginBottom={4}
                    >
                      {example.title}
                    </Text>
                    <Text size="sm" color="gray.500">
                      {example.description}
                    </Text>
                  </VStack>
                  <ChevronRightIcon color="#9ca3af" />
                </HStack>
              </Box>
            </Pressable>
          ))}
        </VStack>
      </ScrollView>
    </Box>
  );
}
