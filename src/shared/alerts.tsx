import { router } from "expo-router/build/global-state/router.js";
import { Alert } from "react-native";

export function AlertForSettingAmount() {
  return `${Alert.alert(
    "Warning!",
    "Παρακαλώ ορίστε τον μηνιαίο προϋπολογισμό σας πριν προσθέσετε έξοδο!",
    [
      {
        text: "ok",
        onPress: () => router.push("/(tabs)/profile"),
      },
    ],
  )}`;
}

export function AddExpeneseAlert() {
  return `${Alert.alert(
    "Warning!",
    "Παρακαλώ ορίστε πρώτα τον μηνιαίο προϋπολογισμό σας!",
    [
      {
        text: "ok",
        onPress: () => router.push("/(tabs)/profile"),
      },
    ],
  )}`;
}

export function SubmitMonthAlert() {
  return `${Alert.alert(
    "Warning!",
    "Προσθέστε τουλάχιστον ένα έξοδο για να συνεχίσετε...",
    [
      {
        text: "ok",
        onPress: () => router.push("/(tabs)/addNewExpenses"),
      },
    ],
  )}`;
}

export function ZeroFee() {
  return `${Alert.alert(
    "Warning!",
    "Το ποσό πρέπει να είναι μεγαλύτερο του μηδενός!",
    [
      {
        text: "ok",
      },
    ],
  )}`;
}
