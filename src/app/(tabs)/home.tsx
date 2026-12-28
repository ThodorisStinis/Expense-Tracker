import {
  Text,
  View,
  Pressable,
  useWindowDimensions,
  FlatList,
  Alert,
} from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { useEffect } from "react";
import { listOfExpenses } from "@/shared/categoryData";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  dateView,
  totalExpenses,
  graphContainer,
  transactions,
  createdExpense,
} from "../../styles/home";
import { STYLES } from "@/styles";
import { useExpenses } from "@/shared/provider";
import { CATEGORYICONS } from "@/shared/icons";
import { useFee } from "@/shared/fee";
import { router } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export function ShowRecentTransactions({ LIST }: any) {
  const { setShowCom, setRECENTEXPENSES } = useExpenses();

  // Modify all the expenses
  function LongPressed(item: string) {
    Alert.alert("Διαγραφή", "Θέλεις να διαγράψεις αυτό το έξοδο;", [
      {
        text: "Διαγραφή",
        onPress: () =>
          setRECENTEXPENSES((prev) =>
            prev.filter((expense) => expense.id !== item),
          ),
      },
      { text: "Ακύρωση" },
    ]);
  }

  return (
    <FlatList
      data={LIST ? LIST.toReversed() : LIST}
      keyExtractor={(item) => item.id}
      scrollEnabled={true}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [
            createdExpense.container,
            {
              opacity: pressed ? 0.7 : 1,
              transform: [{ scale: pressed ? 0.95 : 1 }],
              borderWidth: pressed ? 3 : 1,
              borderColor: pressed ? STYLES.BLACK : STYLES.LIGHTGREY,
            },
          ]}
          onPress={() => {
            {
              router.push("/moreInfo");
              item.fee && setShowCom([item]);
            }
          }}
          onLongPress={() => LongPressed(item.id)}
        >
          <View style={{ flexDirection: "row", marginRight: "6%" }}>
            {
              CATEGORYICONS.find((category) => category.name === item.category)
                ?.value
            }
          </View>
          <View style={createdExpense.info}>
            <Text style={createdExpense.texts}>
              {item.category?.charAt(0).toUpperCase() + item.category?.slice(1)}
            </Text>
            <Text style={createdExpense.dateInfo}>{item.date}</Text>
          </View>
          <View style={createdExpense.outcomeContainer}>
            <Text
              style={[createdExpense.texts, { fontSize: 16 }]}
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              -{item.fee.toFixed(2)} €
            </Text>
          </View>
        </Pressable>
      )}
    />
  );
}

export function ShowDate() {
  const date = new Date();

  const formattedDate = date.toLocaleDateString("el-GR", {
    month: "long",
    year: "numeric",
  });

  return (
    <View style={dateView.container}>
      <Text style={dateView.text}>{formattedDate}</Text>
    </View>
  );
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const {
    budget,
    setBudget,
    rest,
    setRest,
    RECENTEXPENSES,
    setRECENTEXPENSES,
  } = useExpenses();

  // Track Fee
  const FEE = useFee();
  const SUMFEE = `${FEE.find((item) => item.name === "all")?.fee}`;

  // Calculate bar percentage
  const percentage =
    budget > 0 ? Math.min((Number(SUMFEE) / budget) * 100, 100) : 0;
  const radius = Math.min(width * 0.19, 100);

  //Data
  const chartData = listOfExpenses.map((item) => ({
    id: item.id,
    value: item.amount,
    text: item.expense,
    color: item.color,
  }));

  // Calculate REST
  useEffect(() => {
    setRest(budget - Number(SUMFEE));
  }, [SUMFEE]);

  // Load data with AsyncStorage
  useEffect(() => {
    const loadData = async () => {
      const expenses = await AsyncStorage.getItem("expenses");
      const money = await AsyncStorage.getItem("money");

      if (expenses !== null && money !== null) {
        const expList = JSON.parse(expenses);
        const budget = JSON.parse(money);

        setRECENTEXPENSES(expList);
        setBudget(budget);
      }
    };

    loadData();
  }, []);

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <View style={{ margin: 10, marginBottom: 0 }}>
        <ShowDate />
      </View>
      <View style={totalExpenses.container}>
        <View>
          <Text style={totalExpenses.label}>Μηνιαίο Υπόλοιπο</Text>

          <Text style={totalExpenses.priceTag}>{rest} €</Text>
        </View>

        <Text style={totalExpenses.amountLabel}>
          Προϋπολογισμός: {budget.toFixed(2)} €
        </Text>

        <View style={totalExpenses.barContainer}>
          <View style={totalExpenses.progressBar}>
            <View
              style={[totalExpenses.progress, { width: `${percentage}%` }]}
            />
          </View>

          <Text style={totalExpenses.percentageLabel}>
            {percentage.toFixed(0)}%
          </Text>
        </View>
      </View>

      <View style={graphContainer.container}>
        <Text style={graphContainer.label}>Έξοδα ανά Κατηγορία</Text>

        <View style={graphContainer.graph}>
          <PieChart
            data={chartData}
            donut
            radius={radius}
            innerRadius={radius * 0.67}
            centerLabelComponent={() => (
              <View>
                <Text
                  style={graphContainer.innerGraphLabel}
                  adjustsFontSizeToFit
                  numberOfLines={1}
                >
                  {Number(SUMFEE).toFixed(2)}€
                </Text>
              </View>
            )}
          />

          <View style={graphContainer.initialContainer}>
            {listOfExpenses.map((item) => (
              <View key={item.id.toString()} style={graphContainer.stats}>
                <View style={graphContainer.statsInfo}>
                  <Text
                    style={{
                      color: item.color,
                      fontSize: 26,
                    }}
                  >
                    ●
                  </Text>

                  <Text style={graphContainer.dotLabelName}>
                    {item.expense}
                  </Text>
                </View>

                <Text
                  style={graphContainer.priceLabel}
                  adjustsFontSizeToFit
                  numberOfLines={1}
                >
                  {FEE.find((items) => items.name === item.label)?.fee === 0
                    ? "-"
                    : `${FEE.find((items) => items.name === item.label)?.fee} €`}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={transactions.container}>
        <Text style={transactions.label}>Τελευταίες Κινήσεις</Text>
      </View>

      <ShowRecentTransactions LIST={RECENTEXPENSES} />
    </SafeAreaView>
  );
}
