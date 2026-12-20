import { Text, TextInput, Pressable } from "react-native";
import { inputButton, inputArea } from "@/styles/profile";
import { SafeAreaView } from "react-native-safe-area-context";
import { useExpenses } from "@/shared/provider";
import { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

export default function AddNewExpenses() {
  const [clrBudget, setClrBudget] = useState<string>("");
  const { setBudget, budget } = useExpenses();

  function SubmitBudget() {
    const newBudget = Number(clrBudget.replace(",", "."));

    if (Number.isFinite(newBudget) && newBudget > 0) {
      setBudget(newBudget);
      setClrBudget("");
    }

    router.push("/(tabs)/home");
  }

  function DeleteBudget() {
    budget > 0 ? setBudget(0) : alert("Your budget is already zero!");
    router.push("/(tabs)/home");
  }

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <LinearGradient
        colors={["#9333EA", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={inputArea.container}
      >
        <TextInput
          placeholder="Μηνιαίο ποσό..."
          style={inputArea.input}
          keyboardType="decimal-pad"
          value={
            /^[0-9]+$/.test(clrBudget) ? clrBudget : clrBudget.slice(0, -1)
          }
          onChangeText={setClrBudget}
        />
        <Pressable style={inputButton.container} onPress={SubmitBudget}>
          <Text style={inputButton.text}>Δημιουργία budget</Text>
        </Pressable>
        <Pressable style={inputButton.container} onPress={DeleteBudget}>
          <Text style={inputButton.text}>Διαγραφή budget</Text>
        </Pressable>
      </LinearGradient>
    </SafeAreaView>
  );
}
