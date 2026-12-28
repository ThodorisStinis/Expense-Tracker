import { useEffect, useState, useCallback } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { chooseCategory } from "@/shared/categoryData";
import { FlatList } from "react-native";
import { ShowRecentTransactions } from "./home";
import { categories, input, showButts, message } from "@/shared/transactons";
import { useExpenses } from "@/shared/provider";
import type { AMOUNT } from "@/shared/types";
import { router, useFocusEffect } from "expo-router";

export default function AddNewExpenses() {
  const { RECENTEXPENSES } = useExpenses();
  const [found, setFound] = useState<AMOUNT[] | null>(null);
  const [showButtons, setShowButtons] = useState<boolean>(false);
  const [inputVal, setInputVal] = useState("");
  const [bySearch, setBySearch] = useState<AMOUNT[] | null>(null);
  const [categoryButtonName, setCategoryButtonName] =
    useState<string>("Κατηγορίες Εξόδων");

  // Reset the tab to its initial state when switching tabs
  useFocusEffect(
    useCallback(() => {
      setFound(RECENTEXPENSES);
      setShowButtons(false);
      setInputVal("");
      setCategoryButtonName("Κατηγορίες Εξόδων");
    }, []),
  );

  useEffect(() => {
    RECENTEXPENSES.some((expenses) =>
      expenses.description?.includes(inputVal) && inputVal !== ""
        ? setBySearch([expenses])
        : setBySearch([]),
    );
  }, [inputVal]);

  function ShowCategories() {
    setFound([]);
    setShowButtons(!showButtons);
  }

  return (
    <View>
      <TextInput
        placeholder="Αναζήτηση..."
        style={input.inputContainer}
        value={inputVal}
        onChangeText={setInputVal}
      />
      <Pressable
        onPress={ShowCategories}
        style={({ pressed }) => [
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
      >
        <Text style={showButts.button}>{categoryButtonName}</Text>
      </Pressable>

      <View>
        {showButtons && (
          <View
            style={{
              height: "100%",
            }}
          >
            <FlatList
              data={chooseCategory}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id.toString()}
              style={{ marginTop: 5 }}
              renderItem={({ item }) => (
                <Pressable
                  style={({ pressed }) => [
                    categories.buttonCategory,
                    {
                      opacity: pressed ? 0.7 : 1,
                      transform: [{ scale: pressed ? 0.95 : 1 }],
                    },
                  ]}
                  onPress={() => {
                    if (item.label === "all") {
                      setFound(RECENTEXPENSES);
                    } else {
                      const expense = RECENTEXPENSES.filter(
                        (expense) => expense.category === item.label,
                      );
                      setFound(expense);
                    }
                    setShowButtons(!showButtons);
                    setCategoryButtonName(item.expense);
                  }}
                >
                  <Text style={categories.text}>{item.expense}</Text>
                </Pressable>
              )}
            />
          </View>
        )}
      </View>
      <View style={{ marginTop: 6 }}>
        {found !== null
          ? found.length > 0 && <ShowRecentTransactions LIST={found} />
          : RECENTEXPENSES.length > 0 && (
              <ShowRecentTransactions LIST={RECENTEXPENSES} />
            )}
        {inputVal && <ShowRecentTransactions LIST={bySearch} />}
        {RECENTEXPENSES.length === 0 && (
          <View style={message.container}>
            <Text style={message.notFound}>Δεν βρέθηκαν συναλλαγές ...</Text>
            <Pressable
              onPress={() => router.push("/(tabs)/addNewExpenses")}
              style={({ pressed }) => [
                message.button,
                {
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
            >
              <Text style={message.text}>Προσθήκη</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}
