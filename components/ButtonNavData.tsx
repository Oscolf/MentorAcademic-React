import { View, Text, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { useRouter } from "expo-router";
import { colors } from "@/utils/colors";
import { auth, db } from "@/utils/firebase";
import { deleteUser, signOut } from "firebase/auth";
import { doc, deleteDoc } from "firebase/firestore";

type Props = { label: string; goto: string; isLogout?: boolean; isDelete?: boolean };

export default function ButtonNavData({ label, goto, isLogout, isDelete }: Props) {
  const router = useRouter();

  const handlePress = async () => {
    if (isDelete) {
      Alert.alert("Eliminar Cuenta", "Esta acción no se puede deshacer.", [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Eliminar", style: 'destructive',
          onPress: async () => {
            try {
              const user = auth.currentUser;
              if (user) {
                // Opcional: Borrar datos de Firestore primero
                await deleteDoc(doc(db, "users", user.uid));
                // Borrar usuario de Auth
                await deleteUser(user);
                Alert.alert("Cuenta Eliminada", "", [{ text: "OK", onPress: () => router.replace('/') }]);
              }
            } catch (error: any) {
              Alert.alert("Error", "Vuelve a iniciar sesión para realizar esta acción.");
            }
          }
        }
      ]);
    } else if (isLogout) {
      await signOut(auth);
      router.replace('/');
    } else {
      router.push(`/${goto}`);
    }
  };

  return (
    <TouchableOpacity style={[styles.button, isDelete && styles.deleteBtn]} onPress={handlePress}>
      <Text style={styles.text}>{label}</Text>
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
  button: { backgroundColor: colors.middle, padding: 10, borderRadius: 10, marginBottom: 5 },
  deleteBtn: { backgroundColor: '#ff4444' },
  text: { color: colors.texts, textAlign: 'center', fontWeight: "bold" }
});
