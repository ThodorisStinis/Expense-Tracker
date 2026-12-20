import {
  Text,
  View,
  Pressable,
  useWindowDimensions,
  FlatList,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { PieChart } from "react-native-gifted-charts";
import { useEffect, useState } from "react";
import { listOfExpenses } from "@/shared/data";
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

export function ShowRecentTransactions({ LIST }: any) {
  const { setShowCom } = useExpenses();
  return (
    <FlatList
      data={LIST.toReversed()}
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
        >
          <View style={{ flexDirection: "row", marginRight: "6%" }}>
            {
              CATEGORYICONS.find((category) => category.name === item.category)
                ?.value
            }
          </View>
          <View style={createdExpense.info}>
            <Text style={createdExpense.texts}>
              {item.category?.charAt(0).toUpperCase() + item.category!.slice(1)}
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
  const [month, setMonth] = useState(0);
  const { setFee, setBudget, setRECENTEXPENSES } = useExpenses();

  const date = new Date();
  date.setDate(1);
  date.setMonth(date.getMonth() + month);

  const formattedDate = date.toLocaleDateString("el-GR", {
    month: "long",
    year: "numeric",
  });

  return (
    <View style={dateView.container}>
      <Pressable onPress={() => setMonth((prev) => prev - 1)}>
        <AntDesign name="left" size={20} color={STYLES.BLACK} />
      </Pressable>

      <Text style={dateView.text}>{formattedDate}</Text>

      <Pressable
        onPress={() => {
          setMonth((prev) => prev + 1);
          setBudget(0);
          setRECENTEXPENSES([]);
        }}
      >
        <AntDesign name="right" size={20} color={STYLES.BLACK} />
      </Pressable>
    </View>
  );
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const { budget, rest, setRest, RECENTEXPENSES } = useExpenses();

  // Track Fee
  const FEE = useFee();
  const SUMFEE = `${FEE.find((item) => item.name === "all")?.fee}`;

  // Calculate REST
  useEffect(() => {
    setRest(budget - Number(SUMFEE));
  }, [SUMFEE]);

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
