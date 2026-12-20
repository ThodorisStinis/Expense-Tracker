import { View, Text, TextInput, Pressable, Alert } from "react-native";
import { useExpenses } from "@/shared/provider";
import { STYLES } from "@/styles";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Calendar } from "react-native-calendars";
import { useState } from "react";
import { ScrollView } from "react-native";
import {
  bottomContainer,
  categories,
  description,
  submitExpenseButton,
  textInput,
} from "../../styles/addNewExpenses";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Crypto from "expo-crypto";
import { CATEGORYICONS } from "@/shared/icons";
import { router } from "expo-router/build/global-state/router.js";
import { AlertForSettingAmount, AddExpeneseAlert } from "@/shared/alerts";

export default function AddNewExpenses() {
  const {
    fee,
    setFee,
    userDescription,
    setUserDescription,
    setRECENTEXPENSES,
    budget,
  } = useExpenses();

  //Style Buttons & inputs
  const [justStyle, setJustStyle] = useState<string>("");
  const [categoryStyle, setCategoryStyle] = useState<string>("");

  // Calendar
  const [openCalendar, setOpenCalendar] = useState<boolean>(false);
  const [currentDate, setCurrentDate] = useState(
    new Date().toLocaleDateString("sv-SE"),
  );

  const [category, setCategory] = useState("others");

  function NewExpense() {
    if (!budget) {
      router.push("/(tabs)/profile");
      AddExpeneseAlert();
    } else {
      const newExpense = {
        id: Crypto.randomUUID(),
        fee: Number(fee),
        description: userDescription,
        category: category,
        date: currentDate,
      };

      setRECENTEXPENSES((prev) => [...prev, newExpense]);

      // Only resets important areas
      setFee(0);
      setUserDescription("");
      setJustStyle("");
      setCategoryStyle("");
      setCurrentDate(new Date().toLocaleDateString("sv-SE"));
    }
  }

  return (
    <SafeAreaView edges={["left", "right"]} style={{ flex: 1 }}>
      <ScrollView>
        <View>
          <View>
            <Text style={textInput.label}>Ποσό</Text>
            <TextInput
              placeholder="0.00 €"
              keyboardType="decimal-pad"
              style={[
                textInput.inputText,
                {
                  borderColor:
                    justStyle === "amount" ? STYLES.BLACK : STYLES.LIGHTGREY,
                },
              ]}
              maxLength={10}
              value={fee === 0 || isNaN(fee) ? "" : fee.toString()}
              onChangeText={(fee) =>
                budget > 0 ? setFee(Number(fee)) : AlertForSettingAmount()
              }
              onFocus={() => setJustStyle("amount")}
              onBlur={() => setJustStyle("")}
            />
          </View>

          <View>
            <Text style={categories.label}>Κατηγορία</Text>
            <View style={categories.choicesContainer}>
              {CATEGORYICONS.map((category) => (
                <Pressable
                  key={category.name}
                  style={[
                    categories.separateChoice,
                    {
                      borderColor:
                        categoryStyle === category.name
                          ? STYLES.BLACK
                          : STYLES.SUMCONTAINER,
                      opacity: categoryStyle === category.name ? 0.4 : 1,
                    },
                  ]}
                  onPress={() => {
                    setCategory(category.name);
                    setCategoryStyle(category.name);
                  }}
                >
                  {category.value}
                  <Text style={categories.texts}>{category.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>

          <View>
            <View>
              <Text style={description.label}>Περιγραφή (προαιρετικά)</Text>
              <TextInput
                placeholder="π.χ. Σούπερ Μάρκετ"
                style={[
                  description.inputContainer,
                  {
                    borderColor:
                      justStyle === "description"
                        ? STYLES.BLACK
                        : STYLES.LIGHTGREY,
                  },
                ]}
                value={userDescription}
                onChangeText={setUserDescription}
                onFocus={() => setJustStyle("description")}
                onBlur={() => setJustStyle("")}
              />
            </View>

            <View>
              <View>
                <Text style={bottomContainer.label}>Ημερομηνία</Text>
              </View>
              <Pressable
                onPress={() => {
                  setJustStyle("datebutton");
                  setOpenCalendar((prev) => !prev);
                }}
              >
                <View
                  style={[
                    bottomContainer.dateContainer,
                    {
                      borderColor:
                        justStyle === "datebutton"
                          ? STYLES.BLACK
                          : STYLES.LIGHTGREY,
                    },
                  ]}
                >
                  <View>
                    <FontAwesome
                      name="calendar"
                      size={30}
                      color={STYLES.BLUE}
                    />
                  </View>
                  <View>
                    <Text style={bottomContainer.calendarButtonText}>
                      {new Date(currentDate).toLocaleDateString("el-GR", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </Text>
                  </View>
                </View>
              </Pressable>
            </View>

            <View>
              {openCalendar && (
                <Calendar
                  style={{
                    width: 380,
                    alignSelf: "center",
                    borderWidth: 1,
                    borderRadius: 13,
                  }}
                  onDayPress={(day) => {
                    setCurrentDate(day.dateString);
                    setOpenCalendar(false);
                  }}
                />
              )}
            </View>

            <Pressable
              style={({ pressed }) => [
                submitExpenseButton.buttonContainer,
                {
                  opacity: pressed ? 0.7 : 1,
                  transform: [{ scale: pressed ? 0.95 : 1 }],
                },
              ]}
              onPress={() => {
                NewExpense();
              }}
            >
              <Text style={submitExpenseButton.text}>Προσθήκη Εξόδου</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
