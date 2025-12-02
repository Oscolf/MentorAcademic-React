import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, Alert } from 'react-native'
import { colors } from '@/utils/colors';
import { useRouter } from 'expo-router';
import { auth, db } from '@/utils/firebase';
import { collection, addDoc } from 'firebase/firestore';

type Props = { source: any, alt: string };

const ButtonImg = ({ source, alt }: Props) => {
  const router = useRouter();

  const handlePress = () => {
    if (!auth.currentUser) {
      Alert.alert("Error", "Debes iniciar sesión para registrarte.");
      return;
    }

    Alert.alert(
      "Confirmación",
      `¿Desea registrarse al club ${alt}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Aceptar",
          onPress: async () => {
            try {
              // Guardar registro en Firestore
              await addDoc(collection(db, "registros_clubes"), {
                userId: auth.currentUser?.uid,
                clubName: alt,
                fecha: new Date()
              });

              Alert.alert("Éxito", "Te has registrado correctamente.", [
                { text: "OK", onPress: () => router.replace('/MentorAcademic') }
              ]);
            } catch (error) {
              Alert.alert("Error", "No se pudo realizar el registro.");
            }
          }
        }
      ]
    )
  };

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity onPress={handlePress}>
        <ImageBackground source={source} style={styles.containerImg} imageStyle={{ borderRadius: 10 }}>
          <View style={styles.overlay}>
            <Text style={styles.text}>{alt}</Text>
          </View>
        </ImageBackground>
      </TouchableOpacity>
    </View>
  )
}

export default ButtonImg

const styles = StyleSheet.create({
  wrapper: { margin: 10, borderRadius: 10, overflow: 'hidden' },
  containerImg: { height: 120, width: 120, justifyContent: 'flex-end' },
  overlay: { backgroundColor: 'rgba(0,0,0,0.5)', width: '100%', padding: 5 },
  text: { color: 'white', fontSize: 14, fontWeight: "bold", textAlign: "center" },
});
