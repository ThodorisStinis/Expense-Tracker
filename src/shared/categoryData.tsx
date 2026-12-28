import { STYLES } from "@/styles";
import type { Categories } from "./types";

export const listOfExpenses: Categories = [
  {
    id: 1,
    expense: "Σπίτι",
    label: "home",
    amount: 1,
    color: STYLES.LIGHTGREEN,
  },
  {
    id: 2,
    expense: "Φαγητό",
    label: "food",
    amount: 1,
    color: STYLES.LIGHTGREY,
  },
  {
    id: 3,
    expense: "Μετακίνηση",
    label: "transition",
    amount: 1,
    color: STYLES.WHITE,
  },
  { id: 4, expense: "Διασκέδαση", label: "fun", amount: 1, color: "black" },
  { id: 5, expense: "Υγεία", label: "health", amount: 1, color: "yellow" },
  { id: 6, expense: "Άλλα", label: "others", amount: 1, color: "red" },
];

export const chooseCategory: Categories = [
  ...listOfExpenses,
  { id: 7, expense: "Όλα", label: "all", amount: 1, color: "brown" },
];
