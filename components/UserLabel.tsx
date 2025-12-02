import { View, Text, StyleSheet } from "react-native";
import { colors } from "@/utils/colors";

type Props = {
  usuario: string,
  email: string,
};
export default function UserLabel({ usuario, email }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Usuario: {usuario}</Text>
      <Text style={styles.label}>Correo: {email}</Text>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    backgroundColor: colors.foreground,
    borderRadius: 10,
  },
  label: {
    backgroundColor: colors.middle,
    margin: 10,
    padding: 10,
    borderRadius: 10,
  },
});
