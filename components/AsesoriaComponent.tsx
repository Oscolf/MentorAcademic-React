import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, TextInput } from 'react-native';
import { colors } from '@/utils/colors';
import { auth, db } from '@/utils/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function AsesoriaComponent() {
  const [materia, setMateria] = useState('');

  const handleRegistrar = async () => {
    if (!materia.trim()) {
      Alert.alert("Atención", "Escribe el nombre de la materia.");
      return;
    }

    try {
      await addDoc(collection(db, "asesorias_programadas"), {
        userId: auth.currentUser?.uid,
        materia: materia,
        status: 'pendiente',
        fecha: new Date()
      });
      Alert.alert("Registrado", `Asesoría de "${materia}" solicitada.`, [
        { text: "OK", onPress: () => setMateria('') }
      ]);
    } catch (e) {
      Alert.alert("Error", "No se pudo registrar la asesoría.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Solicitar Asesoría</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre de la materia (ej. Cálculo)"
        placeholderTextColor={colors.buttons}
        value={materia}
        onChangeText={setMateria}
      />
      <TouchableOpacity style={styles.button} onPress={handleRegistrar}>
        <Text style={styles.buttonText}>Registrar Solicitud</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: colors.foreground, margin: 20, borderRadius: 10 },
  title: { color: colors.texts, fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  input: { backgroundColor: colors.middle, padding: 12, borderRadius: 8, color: colors.buttons, marginBottom: 15 },
  button: { backgroundColor: colors.middle, padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: colors.texts, fontWeight: 'bold' }
});
