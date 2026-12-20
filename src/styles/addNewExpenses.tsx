import { STYLES, ADDNEWSTYLES } from "@/styles";
import { StyleSheet } from "react-native";

export const textInput = StyleSheet.create({
  label: {
    fontSize: 25,
    marginVertical: 7,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginLeft: 10,
  },
  inputText: {
    fontSize: 32,
    fontFamily: STYLES.FONTFAMILY,
    padding: 10,
    borderWidth: 1,
    marginHorizontal: 10,
    borderRadius: 10,
    borderColor: STYLES.LIGHTGREY,
  },
});

export const categories = StyleSheet.create({
  label: {
    fontSize: 25,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginLeft: 10,
    marginTop: 10,
  },
  choicesContainer: {
    flexDirection: "row",
    marginHorizontal: 5,
    marginVertical: 3,
    flexWrap: "wrap",
  },
  separateChoice: {
    backgroundColor: STYLES.SUMCONTAINER,
    width: "30%",
    height: 100,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 20,
    margin: 5,
    borderWidth: 1,
    borderColor: STYLES.SUMCONTAINER,
  },
  texts: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 17,
    margin: 5,
    fontWeight: "bold",
  },
});

export const bottomContainer = StyleSheet.create({
  calendarButtonText: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 27,
    fontWeight: "bold",
    marginLeft: 14,
  },
  dateContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 12,
    justifyContent: "center",
    marginHorizontal: 10,
  },
  label: {
    fontSize: 25,
    marginVertical: 7,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    marginLeft: 10,
  },
});

export const description = StyleSheet.create({
  label: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 7,
    fontFamily: STYLES.FONTFAMILY,
    marginLeft: 10,
  },
  inputContainer: {
    fontSize: 24,
    fontFamily: STYLES.FONTFAMILY,
    padding: 10,
    borderWidth: 1,
    marginHorizontal: 10,
    borderRadius: 10,
  },
});

export const submitExpenseButton = StyleSheet.create({
  text: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 30,
    backgroundColor: STYLES.APPCOLOR,
    textAlign: "center",
    color: STYLES.WHITE,
    fontWeight: "bold",
    padding: 20,
    borderRadius: 18,
  },
  buttonContainer: {
    marginHorizontal: 10,
    marginVertical: 10,
  },
});
