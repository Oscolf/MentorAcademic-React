import { View, Text, StyleSheet, } from "react-native";
import { colors } from "@/utils/colors";
import Noticias from "@/components/Noticias";

export default function Main() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>¡Bienvenid@</Text>
      {/* TODO: renderizar el "nombre" en el username  */}
      {/* <Text style={styles.name}>{username}</Text> */}
      <Text style={styles.title}>a MentorAcademic!</Text>
      <Noticias />
    </View>
  )
};

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    padding: '10%',
  },
  title: {
    color: colors.middle,
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
    alignSelf: "center",
  },
  text: {
    color: colors.texts,
    fontSize: 24,
    fontWeight: "bold",
    alignSelf: "center",
    marginBottom: 20,
  },
  name: {
    color: colors.texts,
    fontSize: 60,
    fontWeight: "bold",
    alignSelf: "center",
  },
});
