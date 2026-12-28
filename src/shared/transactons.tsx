import { STYLES } from "@/styles";
import { cloneElement } from "react";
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
  text: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 15,
    fontWeight: "bold",
  },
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
    textAlign: "center",
    paddingVertical: 17,
    marginHorizontal: 20,
    borderRadius: 20,
    fontSize: 21,
    fontWeight: "bold",
    fontFamily: STYLES.FONTFAMILY,
    backgroundColor: STYLES.APPCOLOR,
    borderWidth: 2,
    borderColor: STYLES.LIGHTGREY,
    marginBottom: 6,
    minWidth: 370,
    color: STYLES.WHITE,
  },
});

export const message = StyleSheet.create({
  container: {
    marginTop: "20%",
    borderWidth: 3,
    paddingVertical: 100,
    marginHorizontal: 20,
    backgroundColor: STYLES.SUMCONTAINER,
    borderRadius: 12,
    borderColor: STYLES.LIGHTGREY,
  },
  notFound: {
    textAlign: "center",
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 27,
  },
  button: {
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    marginHorizontal: "27%",
    marginTop: 20,
    borderRadius: 15,
    backgroundColor: STYLES.APPCOLOR,
    borderColor: STYLES.LIGHTGREY,
  },
  text: {
    fontFamily: STYLES.FONTFAMILY,
    fontSize: 20,
    color: STYLES.WHITE,
    fontWeight: "bold",
  },
});
