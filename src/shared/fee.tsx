import { useExpenses } from "./provider";

export function useFee() {
  const { RECENTEXPENSES } = useExpenses();

  const FEE = [
    {
      name: "all",
      fee: RECENTEXPENSES.reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "home",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "home",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "food",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "food",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "transition",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "transition",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "fun",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "fun",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "health",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "health",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
    {
      name: "others",
      fee: RECENTEXPENSES.filter(
        (expense) => expense.category === "others",
      ).reduce((sum, item) => sum + item.fee, 0),
    },
  ];

  return FEE;
}
