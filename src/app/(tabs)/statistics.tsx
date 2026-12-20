import { View, Text, Pressable, FlatList } from "react-native";
import { PieChart } from "react-native-gifted-charts";
import { ShowDate } from "./home";
import { listOfExpenses } from "@/shared/data";
import { buttonChoice, chart } from "../../styles/statics";
import { SafeAreaView } from "react-native-safe-area-context";
import { useWindowDimensions } from "react-native";
import { useExpenses } from "@/shared/provider";
import { useFee } from "@/shared/fee";

export default function AddNewExpenses() {
  const { width, height } = useWindowDimensions();
  const { budget } = useExpenses();
  const radius = Math.min(width * 0.35, height * 0.16);

  const chartData = listOfExpenses.map((item) => ({
    id: item.id,
    value: item.amount,
    text: item.expense,
    color: item.color,
  }));

  const FEE = useFee();
  const SUMFEE = `${FEE.find((item) => item.name === "all")?.fee ?? 0}`;

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <View>
        <View style={{ margin: 10 }}>
          <ShowDate />
        </View>

        <View>
          <View style={buttonChoice.container}>
            <Pressable style={buttonChoice.buttonContainer}>
              <Text
                style={[
                  buttonChoice.textButton,
                  { borderBottomStartRadius: 20, borderTopStartRadius: 20 },
                ]}
              >
                Κατηγορίες
              </Text>
            </Pressable>
            <Pressable style={buttonChoice.buttonContainer}>
              <Text
                style={[
                  buttonChoice.textButton,
                  { borderBottomEndRadius: 20, borderTopEndRadius: 20 },
                ]}
              >
                Εξέληξη
              </Text>
            </Pressable>
          </View>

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
            {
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
            }
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
