import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    borderWidth: 2,
    padding: 10,
    margin: 15,
    borderRadius: 12,
  },
});

export const styleMoreInfo = StyleSheet.create({
  date: {
    fontSize: 43,
    color: STYLES.WHITE,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginTop: 10,
  },
  category: {
    color: STYLES.WHITE,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginTop: 5,
    fontSize: 35,
  },
  fee: {
    color: STYLES.WHITE,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    marginTop: 5,
  },
  persentage: {
    color: STYLES.WHITE,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 22,
  },
  description: {
    color: STYLES.WHITE,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 21,
    padding: 12,
    borderRadius: 10,
    textAlign: "center",
  },
  icon: {
    marginVertical: 12,
  },
  commentsLabel: {
    fontFamily: STYLES.FONTFAMILY,
    fontWeight: "bold",
    fontSize: 25,
    color: STYLES.WHITE,
  },
});
