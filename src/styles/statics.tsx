import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const buttonChoice = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 10,
    backgroundColor: STYLES.SUMCONTAINER,
    borderRadius: 13,
  },
  textButton: {
    fontSize: 20,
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

export const info = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 20,
    justifyContent: "space-between",
    borderRadius: 13,
    marginRight: 4,
  },
  categoryLabel: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 15,
    fontWeight: "bold",
  },
  tagPrice: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    fontWeight: "bold",
  },
});

export const barContainer = StyleSheet.create({
  container: {
    marginVertical: 10,
    padding: 12,
    borderWidth: 2,
    borderRadius: 10,
    borderColor: STYLES.LIGHTGREY,
  },
});

export const history = StyleSheet.create({
  buttonContainer: {
    backgroundColor: STYLES.APPCOLOR,
    paddingVertical: 18,
    borderRadius: 12,
    borderColor: STYLES.LIGHTGREY,
    borderWidth: 1,
  },
  texts: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 22,
    textAlign: "center",
    fontWeight: "bold",
    color: STYLES.WHITE,
  },
});
