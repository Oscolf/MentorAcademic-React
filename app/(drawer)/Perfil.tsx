import React, { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import UserLabel from '@/components/UserLabel';
import { colors } from '@/utils/colors';
import ButtonNavData from '@/components/ButtonNavData';
import { auth, db } from '@/utils/firebase';
import { doc, getDoc, collection, query, where, getDocs } from 'firebase/firestore';

const Perfil = () => {
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [registrosClubes, setRegistrosClubes] = useState([]);

  useEffect(() => {
    const fetchUserData = async () => {
      const user = auth.currentUser;
      if (user) {

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setUserData(docSnap.data());
        } else {
          setUserData({ nombre: "Usuario", apellido: "", email: user.email });
        }
        const q = query(collection(db, "registros_clubes"), where("userId", "==", user.uid));
        const querySnapshot = await getDocs(q);
        const clubes: any = [];
        querySnapshot.forEach((doc) => {
          clubes.push({ id: doc.id, ...doc.data() });
        });
        setRegistrosClubes(clubes);
      }
      setLoading(false);
    };

    fetchUserData();
  }, []);

  if (loading) return <ActivityIndicator style={{ marginTop: 50 }} size="large" color={colors.middle} />;

  return (
    <View style={styles.main}>
      <View style={styles.userpanel}>
        <View style={styles.buttonContainer}>
          <ButtonNavData label="Cerrar Sesión" goto='' isLogout={true} />
          <ButtonNavData label="Eliminar cuenta" goto='#' isDelete={true} />
        </View>
        <UserLabel
          usuario={userData ? `${userData.nombre} ${userData.apellido}` : 'Invitado'}
          email={userData ? userData.email : 'Sin correo'}
        />
      </View>

      <View style={styles.containerInfo}>
        <Text style={styles.title}>Clubes Inscritos</Text>
        {registrosClubes.length > 0 ? (
          <FlatList
            data={registrosClubes}
            keyExtractor={(item: any) => item.id}
            renderItem={({ item }) => (
              <View style={styles.itemContainer}>
                <Text style={styles.text}>{item.clubName}</Text>
              </View>
            )}
          />
        ) : (
          <Text style={{ textAlign: 'center', color: colors.texts }}>No estás inscrito en ningún club.</Text>
        )}
      </View>
    </View >
  )
}

export default Perfil

const styles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 10,
  },
  userpanel: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    alignItems: 'center'
  },
  buttonContainer: { flexDirection: 'column', gap: 10 },
  containerInfo: { marginTop: 20, padding: 10 },
  title: { color: colors.middle, fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  itemContainer: { backgroundColor: colors.foreground, padding: 10, marginBottom: 5, borderRadius: 5 },
  text: { color: colors.texts, fontWeight: "bold", fontSize: 16 },
});
