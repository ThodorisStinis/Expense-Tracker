import { STYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  initialContainer: {
    height: "100%",
    padding: 10,
    backgroundColor: STYLES.BLACK,
  },
});

export const inputArea = StyleSheet.create({
  input: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 30,
    borderWidth: 2,
    padding: 10,
    borderColor: STYLES.LIGHTGREY,
    backgroundColor: STYLES.SUMCONTAINER,
    marginTop: 15,
    borderRadius: 12,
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
  buttonsContainer: {
    justifyContent: "flex-end",
    flex: 1,
  },
});
