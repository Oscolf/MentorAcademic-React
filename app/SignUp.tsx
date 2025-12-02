import { View, Text, StyleSheet, } from "react-native";
import SignUpComponent from "@/components/SignUpComponent";
import { colors } from "@/utils/colors";

export default function SignUp() {
  return (
    <View style={styles.main}>
      <View>
        <Text style={styles.title}>SignUp</Text>
        <SignUpComponent />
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
  },
  title: {
    color: colors.texts,
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
  },
});
