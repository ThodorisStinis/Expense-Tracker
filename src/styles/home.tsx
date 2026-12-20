import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const dateView = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 12,
    borderColor: STYLES.LIGHTGREY,
    padding: 10,
    marginBottom: 5,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  text: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 23,
    fontWeight: "bold",
    flexShrink: 1,
    textAlign: "center",
  },
});

export const totalExpenses = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: STYLES.LIGHTGREY,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: STYLES.SUMCONTAINER,
  },

  barContainer: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: "5%",
    gap: 7,
  },

  progressBar: {
    flex: 1,
    height: 18,
    borderWidth: 1,
    borderRadius: 8,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    backgroundColor: STYLES.LIGHTGREEN,
    borderRadius: 8,
  },

  percentageLabel: {
    fontWeight: "bold",
    fontSize: 18,
  },

  label: {
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
  },

  priceTag: {
    fontSize: 24,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginBottom: 5,
  },

  amountLabel: {
    fontSize: 20,
    fontFamily: STYLES.FONTFAMILY,
  },
});

export const graphContainer = StyleSheet.create({
  container: {
    borderWidth: 1,
    marginHorizontal: 10,
    marginVertical: 5,
    borderRadius: 10,
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderColor: STYLES.LIGHTGREY,
  },

  graph: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  initialContainer: {
    flex: 1,
    minWidth: 0,
  },

  innerGraphLabel: {
    textAlign: "center",
    fontSize: 15,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    paddingHorizontal: 5,
  },

  stats: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  label: {
    fontSize: 22,
    marginBottom: 6,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
  },

  dotLabelName: {
    color: STYLES.BLACK,
    fontFamily: STYLES.FONTFAMILY,
    marginLeft: 5,
    flexShrink: 1,
  },

  statsInfo: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  priceLabel: {
    fontSize: 16,
    fontFamily: STYLES.FONTFAMILY,
    flexShrink: 0,
    width: "36%",
    textAlign: "center",
  },
});

export const transactions = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    marginBottom: 5,
  },

  label: {
    fontSize: 23,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
  },
});

export const createdExpense = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginHorizontal: 10,
    marginBottom: 4,
    borderWidth: 1,
    padding: 10,
    borderRadius: 12,
    borderColor: STYLES.LIGHTGREY,
    justifyContent: "space-between",
    alignItems: "center",
  },
  texts: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    fontWeight: "bold",
  },
  dateInfo: {
    fontSize: 15,
    fontFamily: STYLES.FONTFAMILY,
    fontWeight: "bold",
  },
  info: {
    fontFamily: STYLES.FONTFAMILY,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 10,
    flex: 2,
  },
  outcomeContainer: { maxWidth: "25%", minWidth: "25%", alignItems: "center" },
});
