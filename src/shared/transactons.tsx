import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const input = StyleSheet.create({
  inputContainer: {
    fontFamily: STYLES.FONTFAMILY,
    padding: 15,
    fontSize: 20,
    margin: 20,
    marginBottom: 10,
    backgroundColor: STYLES.SUMCONTAINER,
    borderRadius: 20,
    fontWeight: "bold",
    borderWidth: 1,
    borderColor: STYLES.LIGHTGREY,
  },
});

export const categories = StyleSheet.create({
  text: { fontFamily: STYLES.FONTFAMILY, fontSize: 15, fontWeight: "bold" },
  buttonCategory: {
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: STYLES.SUMCONTAINER,
    borderWidth: 1,
    borderColor: STYLES.APPCOLOR,
    marginBottom: 5,
    minWidth: 200,
    alignItems: "center",
    alignSelf: "center",
  },
});

export const showButts = StyleSheet.create({
  button: {
    alignSelf: "center",
    paddingHorizontal: 60,
    borderRadius: 20,
    paddingVertical: 10,
    fontSize: 20,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    backgroundColor: STYLES.APPCOLOR,
    borderWidth: 2,
    borderColor: STYLES.LIGHTGREY,
    marginBottom: 6,
  },
});
