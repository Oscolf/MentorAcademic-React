import { View, Text, StyleSheet, } from "react-native";
import { colors } from "@/utils/colors";
import AsesoriaComponent from "@/components/AsesoriaComponent";
import ButtonNavData from "@/components/ButtonNavData";
export default function Asesorias() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Asesorias</Text>
      <AsesoriaComponent />
      <ButtonNavData label="Agendar" goto="MentorAcademic" />
    </View>
  )
};
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    paddingVertical: '10%',
  },
  title: {
    color: colors.middle,
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
  },
});
