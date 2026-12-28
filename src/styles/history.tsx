import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const history = StyleSheet.create({
  header: {
    fontSize: 30,
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 5,
  },
  innerContainer: {
    borderWidth: 1,
    marginVertical: 3,
    marginHorizontal: 10,
    padding: 10,
    borderRadius: 10,
    borderColor: STYLES.LIGHTGREY,
  },
  category: {
    textAlign: "center",
    fontFamily: STYLES.FONTFAMILY,
    color: STYLES.WHITE,
    fontSize: 30,
    fontWeight: "bold",
  },
  date: {
    textAlign: "center",
    color: STYLES.WHITE,
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    marginBottom: 7,
  },
  fee: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 16,
    color: STYLES.WHITE,
  },
  description: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 16,
    color: STYLES.WHITE,
  },
  texts: {
    color: STYLES.WHITE,
    fontFamily: STYLES.FONTFAMILY,
    fontWeight: "bold",
    fontSize: 19,
  },
});

export const historyButton = StyleSheet.create({
  delete: {
    borderWidth: 1,
    paddingVertical: 20,
    margin: 10,
    alignItems: "center",
    borderRadius: 14,
    marginBottom: "11%",
    borderColor: STYLES.LIGHTGREY,
  },
});
