import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const buttonChoice = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
  },
  textButton: {
    fontSize: 20,
    backgroundColor: STYLES.SUMCONTAINER,
    padding: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
  buttonContainer: {
    flex: 1,
  },
});

export const chart = StyleSheet.create({
  graphText: {
    textAlign: "center",
    fontSize: 30,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    paddingHorizontal: 7,
  },
  container: {
    marginVertical: 10,
    alignSelf: "center",
  },
  graphLabelSum: {
    textAlign: "center",
    fontSize: 25,
    fontFamily: STYLES.FONTFAMILY,
    marginTop: 5,
  },
  statisticsContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  statistics: {
    fontSize: 25,
    fontFamily: STYLES.FONTFAMILY,
    marginBottom: 7,
    marginLeft: 10,
  },
  outerContainer: {
    marginHorizontal: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  percentageLabel: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 25,
    marginTop: 3,
    width: 100,
    textAlign: "center",
  },
  initialContainer: {
    borderWidth: 2,
    borderColor: STYLES.LIGHTGREY,
    marginHorizontal: 10,
    borderRadius: 12,
  },
});
