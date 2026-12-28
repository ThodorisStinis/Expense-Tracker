import { Text, TextInput, Pressable, View } from "react-native";
import { inputButton, inputArea, styles } from "@/styles/profile";
import { SafeAreaView } from "react-native-safe-area-context";
import { useExpenses } from "@/shared/provider";
import { useState, useCallback } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import { SubmitMonthAlert } from "@/shared/alerts";

export default function AddNewExpenses() {
  const [clrBudget, setClrBudget] = useState<string>("");
  const { setBudget, budget, setRECENTEXPENSES, RECENTEXPENSES } =
    useExpenses();

  // Reset the tab to its initial state when switching tabs
  useFocusEffect(
    useCallback(() => {
      return setClrBudget("");
    }, []),
  );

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
    setRECENTEXPENSES([]);

    router.push("/(tabs)/home");
  }

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <LinearGradient
        colors={["#9333EA", "#EC4899"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.initialContainer}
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
        <View style={inputButton.buttonsContainer}>
          <Pressable
            style={({ pressed }) => [
              inputButton.container,
              {
                opacity: pressed ? 0.7 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
            onPress={SubmitBudget}
          >
            <Text style={inputButton.text}>Δημιουργία budget</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              inputButton.container,
              {
                opacity: pressed ? 0.7 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
            onPress={DeleteBudget}
          >
            <Text style={inputButton.text}>Διαγραφή budget</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              inputButton.container,
              {
                opacity: pressed ? 0.7 : 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
              },
            ]}
            onPress={() => {
              RECENTEXPENSES.length > 0
                ? router.push("/history")
                : SubmitMonthAlert();
            }}
          >
            <Text style={inputButton.text}>Προβολή Ιστορικού</Text>
          </Pressable>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}
