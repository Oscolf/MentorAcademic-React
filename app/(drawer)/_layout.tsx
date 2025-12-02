import { Drawer } from "expo-router/drawer";
import { colors } from "@/utils/colors";

export default function TabLayout() {
  return (
    <Drawer
      screenOptions={{
        drawerActiveTintColor: colors.buttons,
        drawerInactiveTintColor: colors.middle,
        headerStyle: {
          backgroundColor: colors.foreground,
        },
        headerShadowVisible: false,
        headerTintColor: colors.texts,
        drawerStyle: {
          backgroundColor: colors.background,
        }
      }}

    >
      <Drawer.Screen name="MentorAcademic" />
      <Drawer.Screen name="Asesorias" />
      <Drawer.Screen name="(tabs)" options={{ title: 'Clubes' }} />
    </Drawer>
  );
}


