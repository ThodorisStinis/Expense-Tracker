import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const inputArea = StyleSheet.create({
  input: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 25,
    borderWidth: 2,
    padding: 10,
    borderColor: STYLES.LIGHTGREY,
    backgroundColor: STYLES.SUMCONTAINER,
    marginBottom: 10,
    borderRadius: 12,
  },
  container: {
    height: "100%",
    padding: 10,
    paddingVertical: "35%",
    backgroundColor: STYLES.BLACK,
  },
});

export const inputButton = StyleSheet.create({
  text: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  container: {
    borderWidth: 1,
    borderColor: STYLES.LIGHTGREY,
    marginBottom: 10,
    paddingVertical: 15,
    backgroundColor: STYLES.SUMCONTAINER,
    borderRadius: 12,
  },
});
