import FontAwesome, { Ionicons } from '@react-native-vector-icons/ionicons';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Início',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="home" color="blue" />,
        }}
      />
      <Tabs.Screen
        name="copas"
        options={{
          title: 'Copas',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="heart" color="red" />,
        }}
      />
      <Tabs.Screen
        name="paus"
        options={{
          title: 'Paus',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="star" color="black" />,
        }}
      />
      <Tabs.Screen
        name="ouros"
        options={{
          title: 'Ouros',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="flash" color="red" />,
        }}
      />
      <Tabs.Screen
        name="espadas"
        options={{
          title: 'Espadas',
          tabBarIcon: ({ color }) => <Ionicons size={28} name="rocket" color="black" />,
        }}
      />
    </Tabs>
  );
}
