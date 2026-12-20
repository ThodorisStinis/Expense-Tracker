import { router } from "expo-router/build/global-state/router.js";
import { Alert } from "react-native";

export function AlertForSettingAmount() {
  return `${Alert.alert(
    "Warning",
    "Please set your monthly budget before adding an expense!",
    [
      {
        text: "ok",
        onPress: () => router.push("/(tabs)/profile"),
      },
    ],
  )}`;
}

export function AddExpeneseAlert() {
  return `${Alert.alert("Warning", "You must set your monthly budget first!", [
    {
      text: "ok",
      onPress: () => router.push("/(tabs)/profile"),
    },
  ])}`;
}
