import { StyleSheet, Text, View } from 'react-native'
import { colors } from '@/utils/colors'

type Props = {
  data: string
}

const Confirmacion = ({ data }: Props) => {
  return (
    <View style={styles.main}>
      <Text style={styles.title}>Confirmacion</Text>
      <View style={styles.container}>
        <Text style={styles.text}>Confirme los datos que enviará:</Text>

      </View>
    </View>
  )
}

export default Confirmacion

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    alignContent: "center",
    padding: '10%',
  },
  container: {
    flex: 1,
    backgroundColor: colors.foreground,
    borderRadius: 10,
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
    textAlign: "center",
    marginBottom: 20,
    margin: 10,
  },


})
