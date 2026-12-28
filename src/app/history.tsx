import { LinearGradient } from "expo-linear-gradient";
import { View, Text, FlatList, Pressable, Alert } from "react-native";
import { useExpenses } from "@/shared/provider";
import { history, historyButton } from "@/styles/history";
import { HR, STYLES } from "@/styles";
import { router } from "expo-router";
import { AddExpeneseAlert } from "@/shared/alerts";

export default function ShowHistory() {
  const { RECENTEXPENSES, setRECENTEXPENSES, setBudget, budget } =
    useExpenses();
  return (
    <LinearGradient
      colors={["#9333EA", "#EC4899"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ height: "100%" }}
    >
      {
        <FlatList
          data={RECENTEXPENSES}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <View>
              {(index === 0 ||
                item.month !== RECENTEXPENSES[index - 1].month) && (
                <Text style={history.header}>{item.month}</Text>
              )}

              <Pressable
                style={history.innerContainer}
                onLongPress={() =>
                  Alert.alert("Διαγραφή", "Θέλεις να διαγράψεις το έξοδο;", [
                    {
                      text: "Ακύρωση",
                    },
                    {
                      text: "Διαγραφή",
                      onPress: () =>
                        setRECENTEXPENSES((prev) =>
                          prev.filter(
                            (expenses) => expenses.category !== item.category,
                          ),
                        ),
                    },
                  ])
                }
              >
                <Text style={history.category}>
                  ⇗ {item.category.toLocaleUpperCase()} ⇖
                </Text>
                <View style={HR.HR} />
                <Text style={history.date}>⇛ {item.date} ⇚</Text>
                <Text style={history.fee}>
                  <Text style={history.texts}>Fee: </Text>
                  {item.fee} €
                </Text>
                <Text style={history.description}>
                  <Text style={history.texts}>Description: </Text>
                  {!item.description
                    ? "Comments not found..."
                    : item.description}
                </Text>
              </Pressable>
            </View>
          )}
        />
      }
      <Pressable
        style={({ pressed }) => [
          historyButton.delete,
          {
            opacity: pressed ? 0.7 : 1,
            transform: [{ scale: pressed ? 0.95 : 1 }],
          },
        ]}
        onPress={() => {
          RECENTEXPENSES.length > 0 || budget > 0
            ? (setRECENTEXPENSES([]), router.push("/(tabs)/home"))
            : AddExpeneseAlert();
        }}
      >
        <Text
          style={{
            color: STYLES.WHITE,
            fontSize: 20,
            fontWeight: "bold",
            fontFamily: STYLES.FONTFAMILY,
          }}
        >
          Delete history
        </Text>
      </Pressable>
    </LinearGradient>
  );
}
