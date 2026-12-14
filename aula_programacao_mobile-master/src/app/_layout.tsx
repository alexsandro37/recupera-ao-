import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="(tabs)"
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="exemploTela"
        options={{ title: "Exemplo Tela" }}
      />

      <Stack.Screen
        name="produtos"
        options={{ title: "Produtos" }}
      />

      <Stack.Screen
        name="confirmacao"
        options={{ title: "Confirmação" }}
      />
    </Stack>
  );
}
