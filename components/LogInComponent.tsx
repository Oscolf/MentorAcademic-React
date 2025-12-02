import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Formik } from "formik";
import * as Yup from "yup";
import { colors } from '@/utils/colors';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/utils/firebase';

const LogInSchema = Yup.object().shape({
  email: Yup.string().email('Correo inválido').required('Requerido'),
  password: Yup.string().required('Requerido'),
});

export default function LogInComponent() {
  const router = useRouter();

  const handleLogin = async (values) => {
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      // Navegar a la pantalla principal después del login
      router.replace('/MentorAcademic');
    } catch (error: any) {
      Alert.alert("Error de acceso", "Credenciales incorrectas o error de red.");
    }
  };

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={LogInSchema}
      onSubmit={handleLogin}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <Text style={styles.label}>Correo Electrónico</Text>
          <TextInput style={styles.input} onChangeText={handleChange('email')} onBlur={handleBlur('email')} value={values.email} keyboardType="email-address" autoCapitalize='none' />
          {errors.email && touched.email && <Text style={styles.error}>{errors.email}</Text>}

          <Text style={styles.label}>Contraseña</Text>
          <TextInput style={styles.input} onChangeText={handleChange('password')} onBlur={handleBlur('password')} value={values.password} secureTextEntry />
          {errors.password && touched.password && <Text style={styles.error}>{errors.password}</Text>}

          <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
        </View>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: colors.foreground, margin: 20, borderRadius: 10 },
  label: { color: colors.texts, fontWeight: 'bold', marginTop: 10 },
  input: { backgroundColor: colors.middle, padding: 10, borderRadius: 10, marginTop: 5, color: colors.buttons },
  error: { color: 'red', fontSize: 12 },
  button: { backgroundColor: colors.middle, padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
  buttonText: { color: colors.texts, fontWeight: 'bold', fontSize: 16 }
});
