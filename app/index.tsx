import { Text, View, StyleSheet, } from "react-native";
import ButtonNav from "@/components/ButtonNav";
import { colors } from "@/utils/colors";
import { db } from "./config/firebase";
import { collection, getDocs } from "firebase/firestore";
import { useEffect } from "react";
export default function Index() {

  const testDB = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "alumnos"));
      querySnapshot.forEach((doc) => {
        console.log(doc.id, " => ", doc.data());
      });
    } catch (error) {
      console.log("Error leyendo datos:", error);
    }
  };

  useEffect(() => {
    testDB();
  }, []);

  return (
    <View style={styles.main}>
      <View>
        <Text style={styles.title}>MentorAcademic</Text>
        <ButtonNav label="Iniciar Sesión" gotoTab="LogIn" />
        <ButtonNav label="Registrarse" gotoTab="SignUp" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    paddingVertical: '50%',
  },
  title: {
    color: colors.middle,
    fontSize: 36,
    fontWeight: "bold",
    alignSelf: "center",
  },
});
