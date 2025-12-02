import { View, Text, StyleSheet, ScrollView, Image } from "react-native";
import { colors } from "@/utils/colors";
import { Culturales } from '@/assets/images/Resources/clubesImgs'
import ButtonImg from "@/components/ButtonImg";

export default function ClubesCulturales() {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Clubes Culturales</Text>
      <View style={styles.container}>

        <View style={styles.containerImgs}>
          <ButtonImg source={Culturales.Ajedrez} alt="Ajedrez" />
          <ButtonImg source={Culturales.BandaGuerra} alt="Banda de Guerra" />
          <ButtonImg source={Culturales.DanzaFolklorica} alt="Danza Folklorica" />
        </View>
        <View style={styles.containerImgs}>
          <ButtonImg source={Culturales.Porristas} alt="Porristas" />
          <ButtonImg source={Culturales.RitmosLatinos} alt="Ritmos Latinos" />
          <ButtonImg source={Culturales.RondallaCanto} alt="Rondalla y Canto" />
        </View>

      </View>
    </View>
  )
};
const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",

  },
  container: {
    backgroundColor: colors.foreground,
    margin: 5,
    padding: 20,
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
    marginVertical: 1,

  },
});
