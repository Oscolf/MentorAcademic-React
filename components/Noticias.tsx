import { ScrollView, StyleSheet, Text, View } from 'react-native'
import { colors } from '@/utils/colors'
import { Link } from 'expo-router'

const Noticias = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Noticias y Comunicados:</Text>
      <ScrollView style={styles.innerContainer}>
        <Text style={styles.text}> *Noticias*</Text>
      </ScrollView>
      <Text style={styles.title}>Redes Sociales</Text>
      <ScrollView style={styles.innerContainer}>
        <View style={styles.socialContainer}>
          <Link href="https://www.facebook.com/OficialUTP" style={styles.innerText}>Facebook</Link>
        </View>
        <View style={styles.socialContainer}>
          <Link href="https://www.instagram.com/utpueblaoficial/" style={styles.innerText}>Instagram</Link>
        </View>
        <View style={styles.socialContainer}>
          <Link href="https://x.com/oficialutp" style={styles.innerText}>X</Link>
        </View>
        <View style={styles.socialContainer}>
          <Link href="https://www.youtube.com/channel/UCRZP7LoCqMnsHJIOmPJ0u_Q" style={styles.innerText}>YouTube</Link>
        </View>
      </ScrollView>
    </ScrollView>
  )
}

export default Noticias

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.foreground,
    alignContent: "center",
    marginHorizontal: -20,
    borderRadius: 10,
    padding: 20,
  },
  innerContainer: {
    flex: 1,
    backgroundColor: colors.middle,
    alignContent: "center",
    paddingVertical: '25%',
    margin: 5,
    borderRadius: 10,
    marginBottom: 20,
  },
  socialContainer: {
    flex: 1,
    backgroundColor: colors.buttons,
    alignContent: "center",
    margin: 20,
    padding: 10,
    paddingVertical: '25%',

  },
  title: {
    color: colors.middle,
    fontSize: 36,
    fontWeight: "bold",
  },
  text: {
    color: colors.texts,
    fontSize: 24,
    fontWeight: "bold",
  },
  innerText: {
    color: colors.foreground,
    fontSize: 24,
    fontWeight: "bold",
  }
});
