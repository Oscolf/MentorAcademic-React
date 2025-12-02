import { View, Text, StyleSheet, } from "react-native";
import LogInComponent from "../components/LogInComponent";
import { colors } from "@/utils/colors";

export default function LogIn() {
  return (
    <View style={styles.main}>
      <View>
        <Text style={styles.title}>LogIn</Text>
        <LogInComponent />
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    paddingVertical: '50%',
    boxShadow: '10',
  },
  title: {
    color: colors.texts,
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
    marginBottom: 20,
  },
});
