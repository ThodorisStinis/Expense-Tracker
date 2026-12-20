import { FlatList, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { useExpenses } from "@/shared/provider";
import { styleMoreInfo, styles } from "@/styles/moreInformation";
import { STYLES } from "@/styles";
import { CATEGORYICONS } from "@/shared/icons";

export default function ModidyComments() {
  const { showCom } = useExpenses();
  return (
    <LinearGradient
      colors={["#9333EA", "#EC4899"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{ height: "100%" }}
    >
      <SafeAreaView edges={["left", "right", "bottom"]} style={{ flex: 1 }}>
        <View>
          {showCom ? (
            <FlatList
              data={showCom}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.container}>
                  <Text style={styleMoreInfo.date}>{item.date}</Text>
                  <Text style={styleMoreInfo.category}>
                    {item.category!.charAt(0).toUpperCase() +
                      item.category?.slice(1)}
                  </Text>
                  <View style={styleMoreInfo.icon}>
                    {
                      CATEGORYICONS.find(
                        (categories) => categories.name === item.category,
                      )?.value
                    }
                  </View>
                  <Text style={styleMoreInfo.fee}>Ποσό: - {item.fee}€</Text>
                  <View
                    style={{
                      height: 1,
                      backgroundColor: STYLES.LIGHTGREY,
                      width: "100%",
                      marginTop: 25,
                    }}
                  />
                  <Text style={styleMoreInfo.persentage}>
                    {item.persentage}
                  </Text>
                  <Text style={styleMoreInfo.commentsLabel}>Σχόλια:</Text>
                  <Text style={styleMoreInfo.description}>
                    {!item.description ? (
                      <Text>Comments not found...</Text>
                    ) : (
                      item.description
                    )}
                  </Text>
                </View>
              )}
            />
          ) : (
            <Text>Loading...</Text>
          )}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
