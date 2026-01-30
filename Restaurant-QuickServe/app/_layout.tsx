import React from "react";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Menú" }} />
      <Stack.Screen name="menu_dia" options={{ title: "Menú del Día" }} />
      <Stack.Screen name="math_trapecio" options={{ title: "Combo Familiar" }} />
      <Stack.Screen name="math-total" options={{ title: "Cálculo Rápido" }} />
    </Stack>
  );
}