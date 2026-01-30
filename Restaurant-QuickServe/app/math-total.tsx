import React from "react";
import { StyleSheet, Text, TextInput, View, Switch, Button } from "react-native";
import { Picker } from "@react-native-picker/picker";

export default function MathTotalScreen() {
  const [amount, setAmount] = React.useState("25");
  const [includeTip, setIncludeTip] = React.useState(false);
  const [tax, setTax] = React.useState("12"); 
  const [result, setResult] = React.useState({ subtotal: 0, iva: 0, tip: 0, total: 0 });

  const money = (n: number) => n.toFixed(2);

  const handleCalculate = () => {
    const a = Number(amount || 0);
    const t = Number(tax || 0) / 100;
    const tipPercentage = includeTip ? 0.1 : 0;

    const subtotal = a;
    const iva = subtotal * t;
    const tip = subtotal * tipPercentage;
    const total = subtotal + iva + tip;

    setResult({ subtotal, iva, tip, total });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cuenta rápida</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Consumo (monto base)</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="numeric"
          style={styles.input}
        />

        <Text style={styles.label}>IVA</Text>
        <Picker selectedValue={tax} onValueChange={(v) => setTax(String(v))}>
          <Picker.Item label="0%" value="0" />
          <Picker.Item label="12%" value="12" />
          <Picker.Item label="15%" value="15" />
        </Picker>

        <View style={styles.switchRow}>
          <Text style={styles.label}>Incluir propina (10%)</Text>
          <Switch value={includeTip} onValueChange={setIncludeTip} />
        </View>

        <Button title="Calcular" onPress={handleCalculate} />
      </View>

      <View style={styles.card}>
        <Text style={styles.rline}>Subtotal: ${money(result.subtotal)}</Text>
        <Text style={styles.rline}>IVA: ${money(result.iva)}</Text>
        <Text style={styles.rline}>Propina: ${money(result.tip)}</Text>
        <Text style={styles.total}>TOTAL: ${money(result.total)}</Text>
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