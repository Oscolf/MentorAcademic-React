import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

import { colors } from "@/utils/colors";
import { use } from "react";

type Props = {
  label: string;
  gotoTab: string;
};

export default function ButtonNav({ label, gotoTab }: Props) {
  const Router = useRouter();
  const handlePress = () => { Router.push(`/${gotoTab}`) }
  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.button} onPress={handlePress}>
        <Text style={styles.text}>{label}</Text>
      </TouchableOpacity>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    boxShadow: '10',
  },
  button: {
    backgroundColor: colors.middle,
    padding: 5,
    borderRadius: 5,
    boxShadow: '10',
  },
  text: {
    color: colors.texts,
    padding: 5,
    fontSize: 18,
    fontWeight: "bold",
  }
});
