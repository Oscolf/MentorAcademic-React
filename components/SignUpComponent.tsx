import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Formik } from "formik";
import * as Yup from "yup";
import { colors } from '@/utils/colors';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '@/utils/firebase';

const SignUpSchema = Yup.object().shape({
  nombre: Yup.string().required('El nombre es obligatorio'),
  apellido: Yup.string().required('El apellido es obligatorio'),
  email: Yup.string().email('Correo inválido').required('Requerido'),
  password: Yup.string().min(6, 'Mínimo 6 caracteres').required('Requerido'),
  confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Las contraseñas no coinciden').required('Confirmar contraseña'),
});

export default function SignUpComponent() {
  const router = useRouter();

  const handleSignUp = async (values) => {
    try {
      // 1. Crear usuario en Auth
      const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
      const user = userCredential.user;

      // 2. Guardar datos adicionales en Firestore
      await setDoc(doc(db, "users", user.uid), {
        nombre: values.nombre,
        apellido: values.apellido,
        email: values.email,
        createdAt: new Date(),
      });

      Alert.alert("Éxito", "Cuenta creada correctamente", [
        { text: "OK", onPress: () => router.replace('/MentorAcademic') } // Navegar al home
      ]);

    } catch (error: any) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <Formik
      initialValues={{ nombre: '', apellido: '', email: '', password: '', confirmPassword: '' }}
      validationSchema={SignUpSchema}
      onSubmit={handleSignUp}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.container}>
            <Text style={styles.label}>Nombre</Text>
            <TextInput style={styles.input} onChangeText={handleChange('nombre')} onBlur={handleBlur('nombre')} value={values.nombre} />
            {errors.nombre && touched.nombre && <Text style={styles.error}>{errors.nombre}</Text>}

            <Text style={styles.label}>Apellido</Text>
            <TextInput style={styles.input} onChangeText={handleChange('apellido')} onBlur={handleBlur('apellido')} value={values.apellido} />
            {errors.apellido && touched.apellido && <Text style={styles.error}>{errors.apellido}</Text>}

            <Text style={styles.label}>Correo</Text>
            <TextInput style={styles.input} onChangeText={handleChange('email')} onBlur={handleBlur('email')} value={values.email} keyboardType="email-address" autoCapitalize='none' />
            {errors.email && touched.email && <Text style={styles.error}>{errors.email}</Text>}

            <Text style={styles.label}>Contraseña</Text>
            <TextInput style={styles.input} onChangeText={handleChange('password')} onBlur={handleBlur('password')} value={values.password} secureTextEntry />
            {errors.password && touched.password && <Text style={styles.error}>{errors.password}</Text>}

            <Text style={styles.label}>Confirmar Contraseña</Text>
            <TextInput style={styles.input} onChangeText={handleChange('confirmPassword')} onBlur={handleBlur('confirmPassword')} value={values.confirmPassword} secureTextEntry />
            {errors.confirmPassword && touched.confirmPassword && <Text style={styles.error}>{errors.confirmPassword}</Text>}

            <TouchableOpacity onPress={() => handleSubmit()} style={styles.button}>
              <Text style={styles.buttonText}>Registrarse</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </Formik>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1 },
  container: { padding: 20, backgroundColor: colors.foreground, margin: 20, borderRadius: 10 },
  label: { color: colors.texts, fontWeight: 'bold', marginTop: 10 },
  input: { backgroundColor: colors.middle, padding: 10, borderRadius: 10, marginTop: 5, color: colors.buttons },
  error: { color: 'red', fontSize: 12 },
  button: { backgroundColor: colors.middle, padding: 15, borderRadius: 10, marginTop: 20, alignItems: 'center' },
  buttonText: { color: colors.texts, fontWeight: 'bold', fontSize: 16 }
});
