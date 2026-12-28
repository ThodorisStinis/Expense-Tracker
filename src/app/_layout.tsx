import { Stack } from "expo-router";
import { ExpensesProvider } from "@/shared/provider";
import { STYLES } from "@/styles";

export default function RootLayout() {
  return (
    <ExpensesProvider>
      <Stack
        screenOptions={{
          headerShown: false,
          headerStyle: {
            backgroundColor: STYLES.APPCOLOR,
          },
          headerTitleStyle: {
            color: STYLES.WHITE,
            fontSize: 30,
            fontWeight: "bold",
          },
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen name="(tabs)" />

        <Stack.Screen
          name="moreInfo"
          options={{
            headerShown: true,
            title: "Πληροφορίες",
            headerBackButtonDisplayMode: "minimal",
            headerTransparent: false,
          }}
        />
        <Stack.Screen
          name="history"
          options={{
            headerShown: true,
            title: "Ιστορικό",
            headerBackButtonDisplayMode: "minimal",
            headerTransparent: false,
          }}
        />
      </Stack>
    </ExpensesProvider>
  );
}
