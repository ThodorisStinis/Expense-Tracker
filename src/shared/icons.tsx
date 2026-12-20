import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import Feather from "@expo/vector-icons/Feather";
import Entypo from "@expo/vector-icons/Entypo";
import { ADDNEWSTYLES } from "@/styles";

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
