import React from "react";
import { Button, StyleSheet, Switch, Text, TextInput, View } from "react-native";

export default function MathTrapecioScreen() {
  const costo_plato = 6.50;
  const costo_bebidas = 1.50;
  const costo_postre = 2.25;

  const [cantidad_platos, setCantidad_platos] = React.useState("0");
  const [cantidad_bebidas, setCantidad_bebidas] = React.useState("0");
  const [cantidad_postre, setCantidad_postre] = React.useState("0");
  const [promo, setPromo] = React.useState(false);

  const subtotal = Number(costo_plato || 0) * Number(cantidad_platos || 0) + Number(costo_bebidas || 0) * Number(cantidad_bebidas || 0) + Number(costo_postre || 0) * Number(cantidad_postre || 0);
  const promo_familiar = subtotal * 0.08;

  const calculo = React.useMemo(() => {
    return subtotal - (promo ? promo_familiar : 0);
  }, [subtotal, promo_familiar, promo]);

  const money = (n: number) => n.toFixed(2);

  const handleCalculate = () => {
    alert(`Subtotal: $${money(subtotal)}\nDescuento: $${money(promo ? promo_familiar : 0)}\nTOTAL: $${money(calculo)}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Combo familiar</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Cantidad platos</Text>
        <TextInput value={cantidad_platos} onChangeText={setCantidad_platos} keyboardType="numeric" style={styles.input} />

        <Text style={styles.label}>Cantidad bebidas</Text>
        <TextInput value={cantidad_bebidas} onChangeText={setCantidad_bebidas} keyboardType="numeric" style={styles.input} />

        <Text style={styles.label}>Cantidad postre</Text>
        <TextInput value={cantidad_postre} onChangeText={setCantidad_postre} keyboardType="numeric" style={styles.input} />
      </View>

      <View style={styles.switchRow}>
        <Text style={styles.label}>Promo:</Text>
        <Switch value={promo} onValueChange={setPromo} />
      </View>

      <Button title="Calcular" onPress={handleCalculate} />

      <View style={styles.card}>
        <Text style={styles.rline}>Subtotal: ${money(subtotal)}</Text>
        <Text style={styles.rline}>Descuento: ${money(promo ? promo_familiar : 0)}</Text>
        <Text style={styles.total}>TOTAL: ${money(calculo)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f6f7fb" },
  title: { fontSize: 22, fontWeight: "900" },
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
    marginTop: 12,
  },
  label: { marginTop: 8, color: "#666", fontWeight: "800" },
  input: {
    marginTop: 6,
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,.10)",
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 12,
  },
  rline: { fontWeight: "800", marginTop: 6 },
  total: { fontWeight: "900", marginTop: 10, fontSize: 18 },
});