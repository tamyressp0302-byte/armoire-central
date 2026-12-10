import { Stack } from 'expo-router';
import { View } from 'react-native';

import { AcessibilidadeFlutuante } from '@/components/acessibilidade-flutuante';

export default function Layout() {
  return (
    <View style={{ flex: 1 }}>
      <Stack
        screenOptions={{
          headerShown: false, // Esconde a barra nativa para usarmos a customizada
          contentStyle: { backgroundColor: '#FFFFFF' },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="produtos" />
        <Stack.Screen name="produto" />
        <Stack.Screen name="quem-somos" />
        <Stack.Screen name="fale-conosco" />
        <Stack.Screen name="conta" />
        <Stack.Screen name="pagamento" />
      </Stack>
      <AcessibilidadeFlutuante />
    </View>
  );
}
