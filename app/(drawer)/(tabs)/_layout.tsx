import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';
import { colors } from "@/utils/colors";

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.middle,
      headerStyle: {
        backgroundColor: colors.buttons,
      },
      headerShadowVisible: false,
      headerTintColor: colors.texts,
      tabBarStyle: {
        backgroundColor: colors.foreground,
      },
    }}>
      <Tabs.Screen
        name="ClubesCulturales"
        options={{
          title: 'Clubes Culturales',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            < Ionicons name={focused ? 'book-sharp' : 'book-outline'} color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="ClubesDeportivos"
        options={{
          title: 'Clubes Deportivos',
          headerShown: false,
          tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'basketball-sharp' : 'basketball-outline'} color={color} size={24} />
          ),
        }}
      />
    </Tabs >
  );
}


