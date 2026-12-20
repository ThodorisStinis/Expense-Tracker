import { createContext, useContext, useState } from "react";
import type { ReactNode, Dispatch, SetStateAction } from "react";
import type { AMOUNT } from "./types";

type AmountContextType = {
  fee: number;
  setFee: Dispatch<SetStateAction<number>>;
  budget: number;
  setBudget: Dispatch<SetStateAction<number>>;
  rest: number;
  setRest: Dispatch<SetStateAction<number>>;
  userDescription: string;
  setUserDescription: Dispatch<SetStateAction<string>>;
  RECENTEXPENSES: AMOUNT[];
  setRECENTEXPENSES: Dispatch<SetStateAction<AMOUNT[]>>;
  showCom: AMOUNT[];
  setShowCom: Dispatch<SetStateAction<AMOUNT[]>>;
};

const ExpensesContext = createContext<AmountContextType | undefined>(undefined);

export function ExpensesProvider({ children }: { children: ReactNode }) {
  const [budget, setBudget] = useState<number>(0);
  const [fee, setFee] = useState<number>(0);
  const [userDescription, setUserDescription] = useState<string>("");
  const [RECENTEXPENSES, setRECENTEXPENSES] = useState<AMOUNT[]>([]);
  const [rest, setRest] = useState<number>(budget);
  const [showCom, setShowCom] = useState<AMOUNT[]>([]);

  return (
    <ExpensesContext.Provider
      value={{
        fee,
        setFee,
        budget,
        setBudget,
        userDescription,
        setUserDescription,
        RECENTEXPENSES,
        setRECENTEXPENSES,
        rest,
        setRest,
        showCom,
        setShowCom,
      }}
    >
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const context = useContext(ExpensesContext);

  if (!context) {
    throw new Error("Missing ExpensesProvider");
  }

  return context;
}
