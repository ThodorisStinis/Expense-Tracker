import { Tabs, useFocusEffect } from "expo-router";
import Ionicons from "@expo/vector-icons/Ionicons";
import AntDesign from "@expo/vector-icons/AntDesign";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { STYLES } from "@/styles";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { NavigationBar } from "expo-navigation-bar";
import { View } from "react-native";

export default function TabLayout() {
  const SPACE = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: STYLES.APPCOLOR,
      }}
    >
      <NavigationBar style="light" />
      <Tabs
        screenOptions={{
          headerStyle: {
            backgroundColor: STYLES.APPCOLOR,
          },
          headerTitleStyle: {
            color: STYLES.WHITE,
            fontSize: 30,
            fontWeight: "bold",
          },
          headerTitleAlign: "center",
          tabBarStyle: {
            height: 70 + SPACE.bottom,
            paddingBottom: SPACE.bottom,
            backgroundColor: STYLES.APPCOLOR,
          },
          tabBarIconStyle: {
            width: 90,
            height: 70,
          },
          tabBarShowLabel: false,
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Έξοδα",
            tabBarIcon: () => (
              <Ionicons name="home" size={30} color={STYLES.WHITE} />
            ),
          }}
        />
        <Tabs.Screen
          name="statistics"
          options={{
            title: "Στατιστικά",
            tabBarIcon: () => (
              <Ionicons
                name="stats-chart-outline"
                size={30}
                color={STYLES.WHITE}
              />
            ),
          }}
        />
        <Tabs.Screen
          name="addNewExpenses"
          options={{
            title: "Νέο Έξοδο",
            tabBarIcon: () => (
              <MaterialIcons name="add-circle" size={70} color={STYLES.WHITE} />
            ),
          }}
        />
        <Tabs.Screen
          name="transactions"
          options={{
            title: "Συναλλαγές",
            tabBarIcon: () => (
              <AntDesign name="bars" size={30} color={STYLES.WHITE} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Λογαριασμός",
            tabBarIcon: () => (
              <Ionicons name="person-outline" size={30} color={STYLES.WHITE} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
