import { useState } from "react";
import { View, Text, TextInput, Pressable } from "react-native";
import { listOfExpenses } from "@/shared/data";
import { FlatList } from "react-native";
import { ShowRecentTransactions } from "./home";
import { categories, input, showButts } from "@/shared/transactons";
import { useExpenses } from "@/shared/provider";
import type { AMOUNT } from "@/shared/types";
import { STYLES } from "@/styles";

export default function AddNewExpenses() {
  const { RECENTEXPENSES } = useExpenses();
  const [found, setFound] = useState<AMOUNT[] | null>(null);
  const [showButtons, setShowButtons] = useState<boolean>(false);

  function ShowCategories() {
    setFound([]);
    setShowButtons(!showButtons);
  }

  return (
    <View>
      <TextInput placeholder="Αναζήτηση..." style={input.inputContainer} />
      <Pressable onPress={ShowCategories}>
        <Text style={showButts.button}>Show Categories</Text>
      </Pressable>

      <View>
        {showButtons && (
          <View
            style={{
              height: "65%",
            }}
          >
            <FlatList
              data={listOfExpenses}
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => item.id.toString()}
              style={{ marginTop: 14 }}
              renderItem={({ item }) => (
                <Pressable
                  style={categories.buttonCategory}
                  onPress={() => {
                    const expense = RECENTEXPENSES.filter(
                      (expense) => expense.category === item.label,
                    );
                    expense ? setFound(expense) : setFound([]);

                    setShowButtons(false);
                  }}
                >
                  <Text style={categories.text}>{item.expense}</Text>
                </Pressable>
              )}
            />
          </View>
        )}
        {found !== null
          ? found.length > 0 && <ShowRecentTransactions LIST={found} />
          : RECENTEXPENSES.length > 0 && (
              <ShowRecentTransactions LIST={RECENTEXPENSES} />
            )}
      </View>
    </View>
  );
}
