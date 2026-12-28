import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import { ADDNEWSTYLES, STYLES } from "@/styles";
import FontAwesome from "@expo/vector-icons/FontAwesome";

export function useStaticCategory() {
  const STATICSICONS = [
    {
      id: "1",
      name: "Σύνολο",
      background: "#EBDEF8",
      image: (
        <Ionicons name="wallet-outline" size={32} color={STYLES.APPCOLOR} />
      ),
    },
    {
      id: "2",
      name: "Ημ. Μέσος Όρος",
      background: "#E2EEFC",
      image: <Entypo name="bar-graph" size={32} color={STYLES.BLUE} />,
    },
    {
      id: "3",
      name: "Μέγιστη Ημέρα",
      background: "#FCF4DE",
      image: <FontAwesome name="calendar" size={32} color={STYLES.BLACK} />,
      date: "mera",
    },
  ];

  return STATICSICONS;
}

export const CATEGORYICONS = [
  {
    name: "home",
    label: "Σπίτι",
    value: <FontAwesome5 name="home" size={55} color={ADDNEWSTYLES.HOME} />,
  },
  {
    name: "food",
    label: "Φαγητό",
    value: (
      <AntDesign name="shopping-cart" size={55} color={ADDNEWSTYLES.SHOPPING} />
    ),
  },
  {
    name: "transition",
    label: "Μετακίνηση",
    value: (
      <FontAwesome5 name="car" size={55} color={ADDNEWSTYLES.TRANSITION} />
    ),
  },
  {
    name: "fun",
    label: "Διασκέδαση",
    value: (
      <Ionicons
        name="game-controller-outline"
        size={55}
        color={ADDNEWSTYLES.FUN}
      />
    ),
  },
  {
    name: "health",
    label: "Υγεία",
    value: <Feather name="heart" size={55} color={ADDNEWSTYLES.HEALTH} />,
  },
  {
    name: "others",
    label: "Άλλα",
    value: (
      <Entypo
        name="dots-three-horizontal"
        size={55}
        color={ADDNEWSTYLES.OTHERS}
      />
    ),
  },
];
