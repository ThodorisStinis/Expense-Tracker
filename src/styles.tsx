import { StyleSheet } from "react-native";

export const STYLES = {
  FONTFAMILY: "Times New Roman",
  APPCOLOR: "hsl(271, 81%, 56%)",
  WHITE: "hsl(0, 0%, 100%)",
  LIGHTGREY: "hsl(0, 19%, 86%)",
  SUMCONTAINER: "hsl(0, 1%, 89%)",
  LIGHTGREEN: "hsl(131, 70%, 61%)",
  BLACK: "hsl(0, 0%, 0%)",
  BLUE: "hsl(221, 59%, 41%)",
};

export const ADDNEWSTYLES = {
  HOME: "hsl(0, 1%, 40%)",
  SHOPPING: "hsl(0, 69%, 46%)",
  TRANSITION: "hsl(244, 34%, 52%)",
  FUN: "hsl(287, 74%, 38%)",
  HEALTH: "hsl(50, 100%, 54%)",
  OTHERS: "hsl(223, 90%, 8%)",
};

export const buttonsBackGrounds = StyleSheet.create({
  grey: {
    backgroundColor: STYLES.SUMCONTAINER,
    borderWidth: 1,
    padding: 20,
  },
  notGrey: {
    backgroundColor: STYLES.WHITE,
    borderWidth: 1,
    padding: 20,
  },
  CLICKED: {
    backgroundColor: STYLES.APPCOLOR,
    borderWidth: 10,
    padding: 20,
  },
});

export const HR = StyleSheet.create({
  HR: {
    height: 1,
    width: "80%",
    backgroundColor: STYLES.LIGHTGREY,
    alignSelf: "center",
    marginVertical: 5,
  },
});
