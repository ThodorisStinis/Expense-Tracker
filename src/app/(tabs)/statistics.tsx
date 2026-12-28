import { View, Text, Pressable, FlatList } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { ShowDate } from "./home";
import { listOfExpenses } from "@/shared/categoryData";
import {
  buttonChoice,
  chart,
  info,
  history,
  barContainer,
} from "../../styles/statics";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import { useExpenses } from "@/shared/provider";
import { useFee } from "@/shared/fee";
import { STYLES } from "@/styles";
import { useState, useCallback } from "react";
import { router, useFocusEffect } from "expo-router";
import { useStaticCategory } from "@/shared/icons";
import { BarChart } from "react-native-gifted-charts";

export default function AddNewExpenses() {
  const { width, height } = useWindowDimensions();
  const { budget, RECENTEXPENSES } = useExpenses();
  const radius = Math.min(width * 0.35, height * 0.16);
  const chartData = listOfExpenses.map((item) => ({
    id: item.id,
    value: item.amount,
    text: item.expense,
    color: item.color,
  }));
  const FEE = useFee();
  const SUMFEE = `${FEE.find((item) => item.name === "all")?.fee ?? 0}`;
  const [styleButtons, setStyleButtons] = useState<boolean>(true);
  const staticCateg = useStaticCategory();

  const barData = FEE.filter((item) => item.name !== "all").map((item) => ({
    value: item.fee,
    label: `${item.name.slice(0, 3).toLocaleUpperCase()}.`,
  }));

  useFocusEffect(
    useCallback(() => {
      return () => setStyleButtons(true);
    }, []),
  );

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <View>
        <View style={{ margin: 10 }}>
          <ShowDate />
        </View>

        <View>
          <View style={buttonChoice.container}>
            <Pressable
              style={({ pressed }) => [
                buttonChoice.buttonContainer,
                {
                  backgroundColor: styleButtons
                    ? STYLES.APPCOLOR
                    : STYLES.SUMCONTAINER,
                  borderRadius: 13,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              onPress={() => setStyleButtons(true)}
            >
              <Text
                style={[
                  buttonChoice.textButton,
                  { color: styleButtons ? STYLES.WHITE : STYLES.BLACK },
                ]}
              >
                Κατηγορίες
              </Text>
            </Pressable>
            <Pressable
              style={({ pressed }) => [
                buttonChoice.buttonContainer,
                {
                  backgroundColor: !styleButtons
                    ? STYLES.APPCOLOR
                    : STYLES.SUMCONTAINER,
                  borderRadius: 13,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              onPress={() => setStyleButtons(false)}
            >
              <Text
                style={[
                  buttonChoice.textButton,
                  { color: !styleButtons ? STYLES.WHITE : STYLES.BLACK },
                ]}
              >
                Εξέληξη
              </Text>
            </Pressable>
          </View>

          {styleButtons ? (
            <View>
              <View style={chart.container}>
                <PieChart
                  data={chartData}
                  donut
                  radius={radius}
                  innerRadius={90}
                  centerLabelComponent={() => (
                    <View>
                      <Text
                        style={chart.graphText}
                        adjustsFontSizeToFit
                        numberOfLines={1}
                      >
                        {Number(SUMFEE).toFixed(2)}€
                      </Text>
                      <Text style={chart.graphLabelSum}>Σύνολο</Text>
                    </View>
                  )}
                />
              </View>
              <View style={chart.initialContainer}>
                <FlatList
                  data={listOfExpenses}
                  keyExtractor={(item) => item.id.toString()}
                  renderItem={({ item }) => (
                    <View style={chart.outerContainer}>
                      <View style={chart.statisticsContainer}>
                        <Text
                          style={{
                            color: `${chartData.find((items) => items.text === item.expense)?.color}`,
                            fontSize: 20,
                          }}
                        >
                          ●
                        </Text>
                        <Text style={chart.statistics}>{item.expense}</Text>
                      </View>
                      <View>
                        <Text
                          style={chart.percentageLabel}
                          adjustsFontSizeToFit
                          numberOfLines={1}
                        >
                          {FEE.find((f) => f.name === item.label)?.fee === 0 ||
                          budget <= 0
                            ? "-"
                            : `${((FEE.find((i) => i.name === item.label)!.fee / budget) * 100).toFixed(1)} %`}
                        </Text>
                      </View>
                    </View>
                  )}
                />
              </View>
            </View>
          ) : (
            <View style={{ margin: 10 }}>
              <FlatList
                numColumns={3}
                data={staticCateg}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                  <View
                    style={[
                      info.container,
                      { backgroundColor: item.background },
                    ]}
                  >
                    <View
                      style={{
                        alignItems: "center",
                        marginBottom: 3,
                      }}
                    >
                      <Text style={{ marginBottom: 5 }}>{item.image}</Text>
                      <Text style={info.categoryLabel}>{item.name}</Text>
                    </View>

                    <View
                      style={{
                        alignItems: "center",
                      }}
                    >
                      {item.name === "Σύνολο" && (
                        <Text>
                          {SUMFEE === "0"
                            ? "-"
                            : `${Number(SUMFEE).toFixed(2)} €`}
                        </Text>
                      )}
                      {item.name === "Ημ. Μέσος Όρος" && (
                        <Text>
                          {SUMFEE === "0"
                            ? "-"
                            : `${(
                                Number(SUMFEE) / RECENTEXPENSES.length
                              ).toFixed(2)} €`}
                        </Text>
                      )}
                      {item.name === "Μέγιστη Ημέρα" && (
                        <Text>
                          {SUMFEE === "0"
                            ? "-"
                            : `${Math.max(
                                ...RECENTEXPENSES.map((fees) => fees.fee),
                              ).toFixed(2)} €`}
                        </Text>
                      )}
                    </View>
                  </View>
                )}
              />
              <View style={barContainer.container}>
                <BarChart
                  data={barData}
                  maxValue={300}
                  frontColor="#9333EA"
                  barWidth={20}
                  spacing={27}
                  barBorderRadius={3}
                  yAxisLabelSuffix="€"
                  yAxisAtTop
                  xAxisThickness={0}
                  yAxisThickness={0}
                  height={250}
                  width={280}
                  initialSpacing={20}
                  nestedScrollEnabled
                />
              </View>
              <Pressable
                style={({ pressed }) => [
                  history.buttonContainer,
                  {
                    opacity: pressed ? 0.4 : 1,
                    transform: [{ scale: pressed ? 0.95 : 1 }],
                  },
                ]}
                onPress={() => router.push("/history")}
              >
                <Text style={history.texts}>ΙΣΟΡΙΚΟ</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
