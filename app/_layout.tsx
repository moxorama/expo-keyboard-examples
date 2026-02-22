import { Stack } from "expo-router/stack";
import { StatusBar } from "expo-status-bar";
import { KeyboardProvider } from "react-native-keyboard-controller";

export default function RootLayout() {
  return (
    <KeyboardProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "transparent",
          },
          headerTransparent: true,
          headerBlurEffect: "systemChromeMaterialLight",
          headerLargeTitle: true,
          headerBackTitleStyle: {
            fontSize: 17,
          },
          headerLargeTitleStyle: {
            fontSize: 34,
            fontWeight: "bold",
          },
          headerBackButtonDisplayMode: "minimal",
          headerTintColor: "#000000",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Keyboard Examples",
            headerLargeTitle: true,
          }}
        />
        <Stack.Screen
          name="simple-input"
          options={{
            title: "Simple Input",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="no-handling"
          options={{
            title: "No Handling",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="keyboard-controller"
          options={{
            title: "Keyboard Controller",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="keyboard-aware-scroll"
          options={{
            title: "KeyboardAwareScrollView",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="sticky-input"
          options={{
            title: "Sticky Input",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="auto-focus"
          options={{
            title: "Auto Focus",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="gorhom-bottom-sheet"
          options={{
            title: "Gorhom Bottom Sheet",
            headerLargeTitle: false,
          }}
        />
        <Stack.Screen
          name="form-sheet"
          options={{
            title: "Form Sheet",
            headerLargeTitle: false,
            headerTransparent: false,
            presentation: "formSheet",
            gestureDirection: "vertical",
            animation: "slide_from_bottom",
            sheetAllowedDetents: [0.5],
            sheetInitialDetentIndex: 0,
            sheetCornerRadius: 24,
            sheetGrabberVisible: true,
            sheetElevation: 24,
            contentStyle: { backgroundColor: "white" },
          }}
        />
      </Stack>
      <StatusBar style="auto" />
    </KeyboardProvider>
  );
}
