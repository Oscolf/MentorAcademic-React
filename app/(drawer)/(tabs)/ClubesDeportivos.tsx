import { View, Text, StyleSheet, } from "react-native";
import { colors } from "@/utils/colors";
import ButtonImg from "@/components/ButtonImg";
import { Deportivos } from "@/assets/images/Resources/clubesImgs";
export default function ClubesDeportivos() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Clubes Deportivos</Text>
      <View style={styles.container}>

        <View style={styles.containerImgs}>
          <ButtonImg source={Deportivos.Atletismo} alt="Atletismo" />
          <ButtonImg source={Deportivos.Basquetbol} alt="Basquetbol" />
          <ButtonImg source={Deportivos.Beisbol} alt="Beisbol" />
        </View>
        <View style={styles.containerImgs}>
          <ButtonImg source={Deportivos.Crossfit} alt="Crossfit" />
          <ButtonImg source={Deportivos.DefensaPersonal} alt="Defensa Personal" />
          <ButtonImg source={Deportivos.Futbol} alt="Futbol" />
        </View>
        <View style={styles.containerImgs}>
          <ButtonImg source={Deportivos.Karate} alt="Karate" />
          <ButtonImg source={Deportivos.Kendo} alt="Kendo" />
        </View>

      </View>
    </View>
  )
};
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    paddingVertical: '30%',
  },
  container: {
    backgroundColor: colors.foreground,
    margin: 5,
    paddingVertical: 20,
    borderRadius: 10,
  },
  title: {
    color: colors.middle,
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
  },
  containerImgs: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginVertical: 10
  },
});
